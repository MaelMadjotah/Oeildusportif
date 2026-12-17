import 'dotenv/config';
import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { ContactFormPayload, ContactSubmissionResponse } from './src/types/cms.ts';
import {
  buildContactMailtoUrl,
  validateContactPayload,
} from './src/utils/cmsLogic.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION =
  process.env.NODE_ENV === 'production' ||
  Boolean(process.env.K_SERVICE) ||
  process.env.npm_lifecycle_event === 'start';

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isAllowedFormspreeUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    return (
      parsed.protocol === 'https:' &&
      parsed.hostname === 'formspree.io' &&
      /^\/f\/[a-zA-Z0-9_-]{4,32}$/.test(parsed.pathname)
    );
  } catch {
    return false;
  }
}

async function persistInquiryLocally(
  record: Record<string, unknown>,
): Promise<void> {
  const dataDir = path.resolve(__dirname, 'data');
  const filePath = path.join(dataDir, 'inquiries.json');
  await fs.mkdir(dataDir, { recursive: true });
  let existing: unknown[] = [];
  try {
    const raw = await fs.readFile(filePath, 'utf8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) existing = parsed;
  } catch {
    // First inquiry file creation
  }
  existing.unshift(record);
  await fs.writeFile(filePath, JSON.stringify(existing.slice(0, 200), null, 2), 'utf8');
}

async function createServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/contact', async (req, res) => {
    const body = (req.body ?? {}) as Partial<ContactFormPayload>;
    const payload: ContactFormPayload = {
      fullName: String(body.fullName ?? '').trim().slice(0, 140),
      email: String(body.email ?? '').trim().slice(0, 180),
      phone: String(body.phone ?? '').trim().slice(0, 40),
      organization: String(body.organization ?? '').trim().slice(0, 160),
      serviceType: String(body.serviceType ?? '').trim().slice(0, 140),
      eventDate: String(body.eventDate ?? '').trim().slice(0, 30),
      eventLocation: String(body.eventLocation ?? '').trim().slice(0, 160),
      budget: String(body.budget ?? '').trim().slice(0, 100),
      description: String(body.description ?? '').trim().slice(0, 4000),
      formspreeEndpoint:
        typeof body.formspreeEndpoint === 'string'
          ? body.formspreeEndpoint.trim().slice(0, 200)
          : undefined,
    };

    const validationErrors = validateContactPayload(payload);
    if (Object.keys(validationErrors).length > 0) {
      const response: ContactSubmissionResponse = {
        ok: false,
        emailSent: false,
        deliveryMode: 'mailto_required',
        recipientEmail:
          process.env.CONTACT_RECIPIENT_EMAIL?.trim() || 'maeljunior2005@gmail.com',
        message: 'Veuillez corriger les champs obligatoires signalés.',
        errors: validationErrors,
      };
      return res.status(400).json(response);
    }

    const recipientEmail =
      process.env.CONTACT_RECIPIENT_EMAIL?.trim() || 'maeljunior2005@gmail.com';
    const inquiryId = `INQ-${Date.now()}`;

    try {
      await persistInquiryLocally({
        id: inquiryId,
        createdAt: new Date().toISOString(),
        ...payload,
        formspreeEndpoint: undefined,
      });
    } catch (err) {
      console.error('Could not persist local inquiry copy:', err);
    }

    // 1. Try real Resend API delivery if configured in server environment
    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    const resendFrom =
      process.env.RESEND_FROM_EMAIL?.trim() ||
      "L'ŒIL DU SPORT <onboarding@resend.dev>";

    if (resendApiKey) {
      try {
        const htmlBody = `
          <h2>Nouvelle demande — L'ŒIL DU SPORT</h2>
          <p><strong>Nom et prénom :</strong> ${escapeHtml(payload.fullName)}</p>
          <p><strong>E-mail :</strong> ${escapeHtml(payload.email)}</p>
          ${payload.phone ? `<p><strong>Téléphone :</strong> ${escapeHtml(payload.phone)}</p>` : ''}
          <p><strong>Organisation :</strong> ${escapeHtml(payload.organization)}</p>
          <p><strong>Prestation :</strong> ${escapeHtml(payload.serviceType)}</p>
          ${payload.eventDate ? `<p><strong>Date :</strong> ${escapeHtml(payload.eventDate)}</p>` : ''}
          ${payload.eventLocation ? `<p><strong>Lieu :</strong> ${escapeHtml(payload.eventLocation)}</p>` : ''}
          ${payload.budget ? `<p><strong>Budget indicatif :</strong> ${escapeHtml(payload.budget)}</p>` : ''}
          <hr />
          <p><strong>Description du projet :</strong></p>
          <p>${escapeHtml(payload.description).replace(/\n/g, '<br />')}</p>
        `;

        const resendRes = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: resendFrom,
            to: [recipientEmail],
            reply_to: payload.email,
            subject: `[L'ŒIL DU SPORT] ${payload.serviceType} — ${payload.organization}`,
            html: htmlBody,
          }),
        });

        if (resendRes.ok) {
          const response: ContactSubmissionResponse = {
            ok: true,
            emailSent: true,
            deliveryMode: 'resend',
            recipientEmail,
            inquiryId,
            message: `Votre demande a bien été transmise par e-mail à L'ŒIL DU SPORT (${recipientEmail}).`,
          };
          return res.status(200).json(response);
        }
      } catch (err) {
        console.error('Resend delivery error:', err);
      }
    }

    // 2. Try configured Formspree webhook (env CONTACT_WEBHOOK_URL or CMS Formspree URL)
    const webhookUrl =
      process.env.CONTACT_WEBHOOK_URL?.trim() ||
      (payload.formspreeEndpoint && isAllowedFormspreeUrl(payload.formspreeEndpoint)
        ? payload.formspreeEndpoint
        : '');

    if (webhookUrl && isAllowedFormspreeUrl(webhookUrl)) {
      try {
        const hookRes = await fetch(webhookUrl, {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            _subject: `[L'ŒIL DU SPORT] ${payload.serviceType} — ${payload.organization}`,
            fullName: payload.fullName,
            email: payload.email,
            phone: payload.phone,
            organization: payload.organization,
            serviceType: payload.serviceType,
            eventDate: payload.eventDate,
            eventLocation: payload.eventLocation,
            budget: payload.budget,
            description: payload.description,
          }),
        });

        if (hookRes.ok) {
          const response: ContactSubmissionResponse = {
            ok: true,
            emailSent: true,
            deliveryMode: 'webhook',
            recipientEmail,
            inquiryId,
            message: `Votre demande a bien été transmise à L'ŒIL DU SPORT.`,
          };
          return res.status(200).json(response);
        }
      } catch (err) {
        console.error('Formspree forwarding error:', err);
      }
    }

    // 3. Honest fallback when no server email provider key is configured yet (never fake confirmation!)
    const mailtoUrl = buildContactMailtoUrl(payload, recipientEmail);
    const response: ContactSubmissionResponse = {
      ok: true,
      emailSent: false,
      deliveryMode: 'mailto_required',
      recipientEmail,
      inquiryId,
      mailtoUrl,
      message:
        "Votre brief a bien été validé et enregistré. L'envoi automatique par serveur e-mail n'étant pas encore activé (clé RESEND_API_KEY ou endpoint Formspree non configuré), cliquez sur le bouton ci-dessous pour transmettre immédiatement votre message pré-rempli.",
    };
    return res.status(200).json(response);
  });

  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`L'ŒIL DU SPORT server listening on http://0.0.0.0:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
