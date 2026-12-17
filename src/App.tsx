import { useCallback, useEffect, useState } from 'react';
import type { CmsState, PortfolioPhoto, PortfolioProject } from './types/cms';
import { DEFAULT_CMS_STATE } from './data/defaultCms';
import { sanitizeCmsState } from './utils/cmsLogic';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PortfolioSection } from './components/PortfolioSection';
import { VideographySection } from './components/VideographySection';
import { ServicesSection } from './components/ServicesSection';
import { AboutSection } from './components/AboutSection';
import { PartnersSection } from './components/PartnersSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { LightboxModal } from './components/LightboxModal';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { AdminCmsModal, type AdminTab } from './components/AdminCmsModal';

const CMS_STORAGE_KEY = 'oeil_du_sport_cms_v2';

function loadInitialCms(): CmsState {
  if (typeof window === 'undefined') return DEFAULT_CMS_STATE;
  try {
    const raw =
      window.localStorage.getItem(CMS_STORAGE_KEY) ||
      window.localStorage.getItem('oeil_du_sport_cms_v1');
    if (!raw) return DEFAULT_CMS_STATE;
    const sanitized = sanitizeCmsState(JSON.parse(raw));
    if (sanitized.videos.length === 0 && !window.localStorage.getItem(CMS_STORAGE_KEY)) {
      return {
        ...sanitized,
        videos: DEFAULT_CMS_STATE.videos,
        projects: DEFAULT_CMS_STATE.projects,
      };
    }
    return sanitized;
  } catch {
    return DEFAULT_CMS_STATE;
  }
}

export default function App() {
  const [cms, setCms] = useState<CmsState>(loadInitialCms);
  const [activeSection, setActiveSection] = useState<string>('accueil');
  const [selectedCategory, setSelectedCategory] = useState<string>('TOUT');
  const [prefilledService, setPrefilledService] = useState<string>('');

  // Modals state
  const [lightboxState, setLightboxState] = useState<{
    photos: PortfolioPhoto[];
    index: number;
  } | null>(null);
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);
  const [adminState, setAdminState] = useState<{ open: boolean; tab: AdminTab }>({
    open: false,
    tab: 'photos',
  });

  // Persist CMS updates to localStorage
  const handleUpdateCms = useCallback((next: CmsState) => {
    setCms(next);
    try {
      window.localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, []);

  // ScrollSpy to highlight active section in fixed navigation
  useEffect(() => {
    const sectionIds = [
      'accueil',
      'portfolio',
      'videographie',
      'services',
      'a-propos',
      'contact',
    ];

    const onScroll = () => {
      const scrollPos = window.scrollY + 180;
      let current = 'accueil';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Sync clean URL hashes for project pages (#projet/<slug>) and admin (#admin)
  useEffect(() => {
    const applyHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#projet/')) {
        const slug = decodeURIComponent(hash.slice('#projet/'.length));
        const found = cms.projects.find((p) => p.slug === slug);
        if (found) setActiveProject(found);
      } else if (hash === '#admin') {
        setAdminState({ open: true, tab: 'photos' });
      }
    };
    applyHash();
    window.addEventListener('hashchange', applyHash);
    return () => window.removeEventListener('hashchange', applyHash);
  }, [cms.projects]);

  const scrollToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(sectionId);
    }
  }, []);

  const handleOpenContact = useCallback(
    (serviceTitle?: string) => {
      if (serviceTitle) {
        setPrefilledService(serviceTitle);
      }
      scrollToSection('contact');
    },
    [scrollToSection],
  );

  const handleOpenLightbox = useCallback(
    (photo: PortfolioPhoto, list: PortfolioPhoto[]) => {
      const idx = Math.max(
        0,
        list.findIndex((p) => p.id === photo.id),
      );
      setLightboxState({ photos: list, index: idx });
    },
    [],
  );

  const handleOpenProject = useCallback((project: PortfolioProject) => {
    setActiveProject(project);
    try {
      window.history.replaceState(null, '', `#projet/${project.slug}`);
    } catch {
      // Ignore history restrictions in sandboxed iframes
    }
  }, []);

  const handleCloseProject = useCallback(() => {
    setActiveProject(null);
    try {
      if (window.location.hash.startsWith('#projet/')) {
        window.history.replaceState(null, '', '#portfolio');
      }
    } catch {
      // Ignore
    }
  }, []);

  const openAdmin = useCallback((tab: AdminTab = 'photos') => {
    setAdminState({ open: true, tab });
  }, []);

  const closeAdmin = useCallback(() => {
    setAdminState((prev) => ({ ...prev, open: false }));
    try {
      if (window.location.hash === '#admin') {
        window.history.replaceState(null, '', '#accueil');
      }
    } catch {
      // Ignore
    }
  }, []);

  const heroPhoto =
    cms.photos.find((p) => p.isHero) ||
    cms.photos[0] ||
    DEFAULT_CMS_STATE.photos[0];

  return (
    <div className="min-h-screen bg-[#080808] text-white">
      <a
        href="#contenu-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#FF5A1F] focus:text-white focus:text-xs focus:font-bold focus:uppercase"
      >
        Aller au contenu principal
      </a>

      <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

      <main id="contenu-principal">
        <HeroSection
          heroPhoto={heroPhoto}
          onExplorePortfolio={() => scrollToSection('portfolio')}
          onStartProject={() => handleOpenContact()}
        />

        <PortfolioSection
          categories={cms.categories}
          photos={cms.photos}
          projects={cms.projects}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onOpenLightbox={handleOpenLightbox}
          onOpenProject={handleOpenProject}
          onOpenContact={handleOpenContact}
          onOpenAdmin={() => openAdmin('photos')}
        />

        <VideographySection
          videos={cms.videos}
          onContactVideo={() => handleOpenContact('VIDÉOGRAPHIE SPORTIVE')}
          onOpenAdminVideos={() => openAdmin('videos')}
        />

        <ServicesSection
          services={cms.services}
          onSelectServiceForContact={handleOpenContact}
        />

        <AboutSection
          locationLabel={cms.settings.locationLabel}
          onContactFounder={() => handleOpenContact()}
        />

        <PartnersSection
          partners={cms.partners}
          onStartCollaboration={() => handleOpenContact('CONTENU & COMMUNICATION SPORTIVE')}
          onOpenAdminPartners={() => openAdmin('partners')}
        />

        <ContactSection
          services={cms.services}
          settings={cms.settings}
          prefilledService={prefilledService}
        />
      </main>

      <Footer
        settings={cms.settings}
        onNavigate={scrollToSection}
        onOpenAdmin={() => openAdmin('photos')}
      />

      {lightboxState && (
        <LightboxModal
          photos={lightboxState.photos}
          currentIndex={lightboxState.index}
          projects={cms.projects}
          onClose={() => setLightboxState(null)}
          onChangeIndex={(nextIndex) =>
            setLightboxState((prev) => (prev ? { ...prev, index: nextIndex } : null))
          }
          onOpenProject={handleOpenProject}
        />
      )}

      {activeProject && (
        <ProjectDetailModal
          project={activeProject}
          photos={cms.photos}
          videos={cms.videos}
          onClose={handleCloseProject}
          onOpenLightbox={handleOpenLightbox}
          onContactForProject={handleOpenContact}
        />
      )}

      {adminState.open && (
        <AdminCmsModal
          cms={cms}
          initialTab={adminState.tab}
          onUpdateCms={handleUpdateCms}
          onClose={closeAdmin}
        />
      )}
    </div>
  );
}
