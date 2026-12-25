import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { ImageBannerSlider } from './components/ImageBannerSlider';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { PerformanceMarketing, EcommerceSection } from './components/GrowthSections';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';
import { AdminModal } from './components/AdminModal';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { ServiceDetailModal } from './components/ServiceDetailModal';
import { ProjectItem, ServiceDetailItem } from './types';

export default function App() {
  const [adminOpen, setAdminOpen] = useState(false);
  const [selectedServicePreset, setSelectedServicePreset] = useState<string>('');
  const [activeProjectDetail, setActiveProjectDetail] = useState<ProjectItem | null>(null);
  const [activeServiceDetail, setActiveServiceDetail] = useState<ServiceDetailItem | null>(null);

  const scrollToId = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  const handleStartProject = () => scrollToId('contact');
  const handleExploreProjects = () => scrollToId('projects');
  const handleSelectService = (serviceName: string) => {
    setSelectedServicePreset(serviceName);
    scrollToId('contact');
  };
  const handleRequestSimilarProject = (projectTitle: string) => {
    setSelectedServicePreset(`Platform like ${projectTitle}`);
    scrollToId('contact');
  };

  return (
    <div className="min-h-screen bg-white text-[#222222] font-sans antialiased selection:bg-[#1C1F22] selection:text-white flex flex-col overflow-x-clip">
      <Navbar
        onOpenAdmin={() => setAdminOpen(true)}
        onSelectService={handleSelectService}
        onOpenServiceDetail={setActiveServiceDetail}
      />
      <ImageBannerSlider onRequestQuote={handleStartProject} onExplorePortfolio={handleExploreProjects} />
      <main className="flex-1">
        <Hero onStartProject={handleStartProject} onExploreProjects={handleExploreProjects} />
        <About />
        <Services onSelectService={handleSelectService} onOpenServiceDetail={setActiveServiceDetail} />
        <PerformanceMarketing onSelectService={handleSelectService} onOpenServiceDetail={setActiveServiceDetail} />
        <EcommerceSection onSelectService={handleSelectService} onOpenServiceDetail={setActiveServiceDetail} />
        <Projects
          onOpenProjectDetail={setActiveProjectDetail}
          onRequestSimilarProject={handleRequestSimilarProject}
        />
        <Experience />
        <ContactForm selectedServicePreset={selectedServicePreset} onSubmissionSuccess={() => {}} />
      </main>
      <Footer onOpenAdmin={() => setAdminOpen(true)} />
      <AdminModal isOpen={adminOpen} onClose={() => setAdminOpen(false)} />
      <ProjectDetailModal
        project={activeProjectDetail}
        onClose={() => setActiveProjectDetail(null)}
        onRequestThisProject={handleRequestSimilarProject}
      />
      <ServiceDetailModal
        detail={activeServiceDetail}
        onClose={() => setActiveServiceDetail(null)}
        onRequestService={handleSelectService}
      />
    </div>
  );
}
