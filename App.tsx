
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AdminPortal from './components/AdminPortal';
import WhatsAppChat from './components/WhatsAppChat';
import { SERVICES_DATA, INITIAL_PROJECTS } from './constants';
import { 
  ArrowUpRight, 
  ArrowRight, 
  ExternalLink, 
  ArrowLeft, 
  Calendar, 
  Tag, 
  CheckCircle2, 
  Shield, 
  Zap, 
  Globe, 
  Cpu, 
  Send,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  Instagram
} from 'lucide-react';
import { Project, AppView, SiteSettings, Service, Lead } from './types';

// Standalone component to avoid Rules of Hooks violation
const ContactPage: React.FC<{
  context: { source: string; plan: string };
  leads: Lead[];
  setLeads: React.Dispatch<React.SetStateAction<Lead[]>>;
  onSuccess: () => void;
}> = ({ context, leads, setLeads, onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    plan: context.plan,
    interest: context.source
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newLead: Lead = {
      ...formData,
      id: Date.now().toString(),
      status: 'new',
      date: new Date().toISOString().split('T')[0]
    };
    setLeads([newLead, ...leads]);
    setSubmitted(true);
    setTimeout(onSuccess, 3000);
  };

  return (
    <section className="min-h-screen pt-32 pb-20 px-6 relative flex items-center justify-center bg-[#050505] overflow-hidden">
      <div className="absolute inset-0 opacity-10 pointer-events-none select-none">
        <div className="absolute inset-0 bg-grid opacity-20"></div>
        <div className="flex flex-wrap gap-10 justify-center rotate-12 scale-150 grayscale brightness-50">
           {Array.from({length: 40}).map((_, i) => (
             <div key={i} className="w-24 h-48 border border-white/20 rounded-full"></div>
           ))}
        </div>
      </div>

      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
        <div className="text-left animate-in fade-in slide-in-from-left-10 duration-1000">
           <div className="relative inline-block">
             <h2 className="text-8xl md:text-[10rem] font-black leading-none uppercase italic tracking-tighter text-[#00df82] mix-blend-screen">Let's</h2>
             <h2 className="text-8xl md:text-[10rem] font-black leading-none uppercase italic tracking-tighter text-white drop-shadow-[0_10px_30px_rgba(255,255,255,0.2)] -mt-6">Talk!</h2>
           </div>
           <p className="text-gray-500 text-xl font-medium mt-10 max-w-sm italic">
             Tell us about your next big vision. We have the architecture to build it.
           </p>
        </div>

        <div className="animate-in fade-in slide-in-from-right-10 duration-1000">
          {submitted ? (
            <div className="bg-[#111111] border border-[#00df82]/30 p-12 rounded-[3rem] text-center">
               <div className="w-20 h-20 bg-[#00df82]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={40} className="text-[#00df82]" />
               </div>
               <h3 className="text-3xl font-black uppercase italic mb-4">Transmission Received</h3>
               <p className="text-gray-400">Our senior architects are reviewing your brief. We'll be in touch within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-[#111111] border border-white/5 p-8 md:p-12 rounded-[3rem] space-y-6 shadow-2xl backdrop-blur-xl">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3 ml-1">Name</label>
                  <input 
                    required 
                    type="text" 
                    placeholder="Jane Smith"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-[#00df82] outline-none transition-all placeholder:text-gray-700"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3 ml-1">Email</label>
                  <input 
                    required 
                    type="email" 
                    placeholder="jane@framer.com"
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-[#00df82] outline-none transition-all placeholder:text-gray-700"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3 ml-1">Phone Number</label>
                  <input 
                    required 
                    type="tel" 
                    placeholder="+1 (555) 000-0000"
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-[#00df82] outline-none transition-all placeholder:text-gray-700"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3 ml-1">Investment Plan</label>
                  <select 
                    value={formData.plan}
                    onChange={e => setFormData({...formData, plan: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-[#00df82] outline-none transition-all appearance-none"
                  >
                    <option className="bg-[#111111]" value="Basic Plan">Basic Plan ($2,499)</option>
                    <option className="bg-[#111111]" value="Premium Plan">Premium Plan ($4,999)</option>
                    <option className="bg-[#111111]" value="Enterprise Plan">Enterprise (Custom)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3 ml-1">Message</label>
                <textarea 
                  required 
                  rows={4} 
                  placeholder="Write your message"
                  value={formData.message}
                  onChange={e => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-[#00df82] outline-none transition-all resize-none placeholder:text-gray-700"
                />
              </div>

              <button 
                type="submit"
                className="w-full bg-gradient-to-r from-[#00b067] to-[#00df82] text-black py-5 rounded-2xl font-black uppercase italic tracking-widest shadow-[0_15px_40px_rgba(0,223,130,0.3)] hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center space-x-3"
              >
                <span>Submit</span>
                <Send size={18} />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.LANDING);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  
  const [contactContext, setContactContext] = useState({ source: 'General Inquiry', plan: 'Basic Plan' });

  const [leads, setLeads] = useState<Lead[]>(() => {
    const saved = localStorage.getItem('qalore_leads');
    try {
      return saved ? JSON.parse(saved) : [
        { id: '1', name: 'James Wilson', email: 'james@example.com', phone: '+123456789', interest: 'Fintech App Development', message: 'I need a banking app.', plan: 'Premium Plan', status: 'new', date: '2024-05-10' },
      ];
    } catch (e) {
      return [];
    }
  });

  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem('qalore_projects');
    return saved ? JSON.parse(saved) : INITIAL_PROJECTS.map(p => ({
      ...p,
      subtitle: `Full Strategic Revamp for ${p.title}`,
      metric1Value: '40%',
      metric1Label: 'Growth in digital footprint',
      metric2Value: '70%',
      metric2Label: 'Conversion optimization'
    }));
  });

  const [deletedProjects, setDeletedProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem('qalore_deleted_projects');
    return saved ? JSON.parse(saved) : [];
  });

  const [settings, setSettings] = useState<SiteSettings>(() => {
    const saved = localStorage.getItem('qalore_settings');
    return saved ? JSON.parse(saved) : { logoUrl: '', logoSize: 50 };
  });

  useEffect(() => {
    localStorage.setItem('qalore_leads', JSON.stringify(leads));
  }, [leads]);

  useEffect(() => {
    localStorage.setItem('qalore_projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('qalore_deleted_projects', JSON.stringify(deletedProjects));
  }, [deletedProjects]);

  useEffect(() => {
    localStorage.setItem('qalore_settings', JSON.stringify(settings));
  }, [settings]);

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
    setCurrentView(AppView.PROJECT_DETAIL);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleServiceClick = (service: Service) => {
    setSelectedService(service);
    setCurrentView(AppView.SERVICE_DETAIL);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToContact = (source: string, plan: string = 'Basic Plan') => {
    setContactContext({ source, plan });
    setCurrentView(AppView.CONTACT);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (href: string) => {
    if (href === '#contact') {
      navigateToContact('Navigation Menu');
      return;
    }
    
    setCurrentView(AppView.LANDING);
    setTimeout(() => {
      if (href === '#home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const id = href.replace('#', '');
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }
    }, 50);
  };

  const renderLanding = () => (
    <>
      <Hero onAdminClick={() => setCurrentView(AppView.ADMIN)} />
      
      {/* Services Section */}
      <section id="services" className="py-20 md:py-32 px-4 md:px-6 max-w-7xl mx-auto">
          <div className="text-center mb-16 md:mb-24">
              <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">Mastery in Action</h2>
              <p className="text-gray-400 max-w-xl mx-auto text-sm md:text-base px-4">
                From custom development to AI integration, we build the tools that define industry leaders.
              </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {SERVICES_DATA.map((service, idx) => (
                  <div 
                      key={idx} 
                      className="group bg-[#111111] border border-white/5 p-8 md:p-12 rounded-[2.5rem] transition-all duration-500 hover:border-[#00df82]/20 hover:bg-[#151515] flex flex-col h-full"
                  >
                      <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center mb-8 text-[#00df82] group-hover:scale-110 transition-transform duration-500">
                         {service.icon}
                      </div>
                      <h3 className="text-2xl md:text-3xl font-bold mb-6 tracking-tight">
                        {service.title}
                      </h3>
                      <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-10 flex-grow">
                        {service.description}
                      </p>
                      <button 
                        onClick={() => handleServiceClick(service)}
                        className="flex items-center space-x-3 cursor-pointer group/link text-left"
                      >
                        <span className="text-[10px] md:text-xs font-black tracking-widest uppercase text-white group-hover/link:text-[#00df82] transition-colors">
                          LEARN MORE
                        </span>
                        <div className="w-7 h-7 rounded-full border border-white/20 flex items-center justify-center group-hover/link:border-[#00df82] group-hover/link:bg-[#00df82]/10 transition-all">
                          <ArrowUpRight size={14} className="text-gray-400 group-hover/link:text-[#00df82]" />
                        </div>
                      </button>
                  </div>
              ))}
          </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 md:py-32 px-4 md:px-6 bg-[#080808] border-y border-white/5 overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
                <div>
                  <h2 className="text-4xl md:text-6xl font-black mb-4 tracking-tighter uppercase italic">Featured Case Studies</h2>
                  <p className="text-gray-500 max-w-lg text-sm md:text-base font-medium">
                    High-impact digital products crafted with surgical precision.
                  </p>
                </div>
                <button className="text-[#00df82] font-black text-xs tracking-[0.3em] uppercase flex items-center space-x-2 group">
                  <span>DISCOVER ALL</span>
                  <div className="w-10 h-10 border border-[#00df82]/30 rounded-full flex items-center justify-center group-hover:bg-[#00df82] group-hover:text-black transition-all">
                    <ArrowRight size={18} />
                  </div>
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
                {projects.map((project, idx) => (
                  <div 
                    key={project.id} 
                    className="group cursor-pointer"
                    onClick={() => handleProjectClick(project)}
                  >
                      <div className={`aspect-square sm:aspect-[4/3] rounded-[3.5rem] mb-8 relative overflow-hidden transition-all duration-700 group-hover:scale-[1.015] ${
                        project.imageUrl 
                          ? `shadow-2xl p-8 md:p-14 ${idx % 2 === 0 ? 'bg-gradient-to-br from-[#2a2a2a] to-[#2a4d3d]' : 'bg-gradient-to-br from-[#2a4d3d] to-[#1a1a1a]'}`
                          : 'border-2 border-dashed border-white/10 bg-transparent flex items-center justify-center'
                      }`}>
                          {project.imageUrl && (
                            <div className="absolute inset-0 opacity-[0.2] mix-blend-overlay pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
                          )}
                          
                          <div className="w-full h-full relative z-10 flex items-center justify-center">
                            {project.imageUrl ? (
                              <img 
                                src={project.imageUrl} 
                                alt={project.title} 
                                className="w-[115%] max-w-none h-auto object-cover rounded-[2rem] shadow-[0_40px_100px_rgba(0,0,0,0.6)] rotate-[3deg] group-hover:rotate-0 transition-transform duration-1000"
                              />
                            ) : (
                              <div className="text-white/20 font-black italic text-4xl uppercase tracking-[0.2em] -rotate-3 transition-opacity group-hover:opacity-100 opacity-60">
                                Media Draft
                              </div>
                            )}
                          </div>
                      </div>

                      <div className="bg-[#111111] border border-white/5 rounded-[3rem] p-10 md:p-14 transition-all group-hover:border-[#00df82]/30 hover:shadow-[0_20px_50px_rgba(0,223,130,0.05)]">
                          <div className="flex items-center space-x-3 mb-8">
                            <span className="bg-[#00df82]/10 text-[#00df82] text-[10px] font-black px-4 py-2 rounded-full uppercase tracking-[0.2em] border border-[#00df82]/20">CASE STUDY</span>
                            <span className="text-gray-500 text-[10px] font-bold uppercase tracking-[0.2em]">{project.workType}</span>
                          </div>
                          
                          <h3 className="text-4xl md:text-5xl font-black mb-8 tracking-tighter leading-[1.1] group-hover:text-[#00df82] transition-colors uppercase italic">
                            {project.subtitle || project.title}
                          </h3>
                          
                          <div className="grid grid-cols-2 gap-10 border-t border-white/5 pt-10">
                              <div className="space-y-3">
                                <p className="text-5xl md:text-7xl font-black text-[#00df82] tracking-tighter leading-none">{project.metric1Value || '0%'}</p>
                                <p className="text-[11px] text-gray-500 font-bold uppercase tracking-[0.15em] leading-tight max-w-[150px]">{project.metric1Label || 'N/A'}</p>
                              </div>
                              <div className="space-y-3">
                                <p className="text-5xl md:text-7xl font-black text-[#00df82] tracking-tighter leading-none">{project.metric2Value || '0%'}</p>
                                <p className="text-[11px] text-gray-500 font-bold uppercase tracking-[0.15em] leading-tight max-w-[150px]">{project.metric2Label || 'N/A'}</p>
                              </div>
                          </div>
                      </div>
                  </div>
                ))}
            </div>
          </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 md:py-32 px-4 md:px-6 max-w-7xl mx-auto">
          <div className="text-center mb-16 md:mb-24">
              <h2 className="text-4xl md:text-6xl font-black mb-4 tracking-tighter uppercase italic">Investment Plans</h2>
              <p className="text-gray-400 max-w-xl mx-auto text-sm md:text-base px-4">
                Tailored architectural solutions for every stage of your digital journey.
              </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="bg-[#111111] border border-white/5 p-10 rounded-[2.5rem] flex flex-col hover:border-white/20 transition-all group">
                  <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-gray-400 mb-8">
                    <Globe size={24} />
                  </div>
                  <h3 className="text-2xl font-black uppercase italic mb-2 tracking-tight">Basic Plan</h3>
                  <div className="flex items-baseline space-x-2 mb-8">
                    <span className="text-5xl font-black text-white">$2,499</span>
                    <span className="text-gray-500 text-xs font-bold uppercase tracking-widest">/ Project</span>
                  </div>
                  <ul className="space-y-4 mb-12 flex-grow">
                    {['Single Landing Page', 'Custom UI/UX Draft', 'Standard SEO Setup', '1 Week Support'].map((f, i) => (
                      <li key={i} className="flex items-center space-x-3 text-sm text-gray-400">
                        <CheckCircle2 size={16} className="text-[#00df82]" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <button onClick={() => navigateToContact('Basic Plan Selection', 'Basic Plan')} className="w-full border border-white/10 py-4 rounded-xl font-bold hover:bg-white/5 transition-colors uppercase tracking-widest text-xs">Choose Basic</button>
              </div>

              <div className="bg-[#111111] border-2 border-[#00df82]/30 p-10 rounded-[2.5rem] flex flex-col relative overflow-hidden transform scale-105 shadow-[0_0_60px_rgba(0,223,130,0.1)]">
                  <div className="absolute top-0 right-0 bg-[#00df82] text-black px-6 py-2 rounded-bl-2xl text-[10px] font-black uppercase tracking-[0.2em]">MOST POPULAR</div>
                  <div className="w-12 h-12 bg-[#00df82]/10 rounded-xl flex items-center justify-center text-[#00df82] mb-8">
                    <Zap size={24} />
                  </div>
                  <h3 className="text-2xl font-black uppercase italic mb-2 tracking-tight">Premium Plan</h3>
                  <div className="flex items-baseline space-x-2 mb-8">
                    <span className="text-5xl font-black text-[#00df82]">$4,999</span>
                    <span className="text-gray-400 text-xs font-bold uppercase tracking-widest">/ Project</span>
                  </div>
                  <ul className="space-y-4 mb-12 flex-grow">
                    {['Full Brand Revamp', 'Multi-page Development', 'Advanced AI Integration', 'Conversion Optimization', '30 Days Priority Support'].map((f, i) => (
                      <li key={i} className="flex items-center space-x-3 text-sm text-white font-medium">
                        <CheckCircle2 size={16} className="text-[#00df82]" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <button onClick={() => navigateToContact('Premium Plan Selection', 'Premium Plan')} className="w-full bg-[#00df82] text-black py-4 rounded-xl font-black uppercase tracking-widest text-xs green-glow hover:scale-[1.02] transition-all">Choose Premium</button>
              </div>

              <div className="bg-[#111111] border border-white/5 p-10 rounded-[2.5rem] flex flex-col hover:border-white/20 transition-all group">
                  <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-gray-400 mb-8">
                    <Cpu size={24} />
                  </div>
                  <h3 className="text-2xl font-black uppercase italic mb-2 tracking-tight">Enterprise Plan</h3>
                  <div className="flex items-baseline space-x-2 mb-8">
                    <span className="text-5xl font-black text-white">Custom</span>
                  </div>
                  <ul className="space-y-4 mb-12 flex-grow">
                    {['Full Custom Architecture', 'Proprietary AI Models', 'Scale-out Infrastructure', '24/7 Dedicated Support', 'White-glove Service'].map((f, i) => (
                      <li key={i} className="flex items-center space-x-3 text-sm text-gray-400">
                        <CheckCircle2 size={16} className="text-[#00df82]" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <button onClick={() => navigateToContact('Enterprise Plan Selection', 'Enterprise Plan')} className="w-full border border-white/10 py-4 rounded-xl font-bold hover:bg-white/5 transition-colors uppercase tracking-widest text-xs">Contact Sales</button>
              </div>
          </div>
      </section>

      {/* Call to Action Section */}
      <section id="contact-cta" className="py-32 md:py-48 px-4 md:px-6 relative overflow-hidden bg-black min-h-[600px] flex items-center justify-center">
          <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden select-none">
            <div className="absolute inset-0 bg-black/60 z-10 backdrop-blur-[2px]"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black z-10 opacity-80"></div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 opacity-30 transform -rotate-6 scale-125 -translate-y-20">
              {projects.filter(p => p.imageUrl).map((p, i) => (
                <div key={i} className={`aspect-[4/3] rounded-3xl overflow-hidden transition-all duration-[3000ms] ${i % 2 === 0 ? 'translate-y-12' : '-translate-y-8'}`}>
                  <img src={p.imageUrl} alt="" className="w-full h-full object-cover grayscale brightness-50 contrast-125" />
                </div>
              ))}
            </div>
          </div>

          <div className="max-w-5xl mx-auto text-center relative z-20">
              <h2 className="text-5xl md:text-9xl font-black mb-8 md:mb-16 text-white leading-tight uppercase italic tracking-tighter drop-shadow-2xl">
                Ready to build the future?
              </h2>
              <p className="text-xl md:text-3xl text-gray-400 mb-12 md:mb-20 px-4 font-light italic opacity-90">
                Let's discuss how our expert code can fuel your next big success.
              </p>
              <div className="relative inline-block group">
                <div className="absolute inset-0 bg-[#00df82] blur-3xl opacity-30 group-hover:opacity-60 transition-opacity duration-500"></div>
                <button 
                  onClick={() => navigateToContact('Landing CTA')}
                  className="relative w-full sm:w-auto bg-[#00df82] text-black px-16 md:px-24 py-6 md:py-8 rounded-full text-2xl md:text-4xl font-black shadow-[0_20px_60px_rgba(0,223,130,0.4)] hover:scale-105 active:scale-95 transition-all uppercase tracking-tighter italic"
                >
                    START YOUR PROJECT
                </button>
              </div>
          </div>
      </section>
    </>
  );

  const renderServiceDetail = () => {
    if (!selectedService) return null;
    return (
      <div className="pt-32 pb-20 md:pt-40 animate-in fade-in duration-1000">
        <div className="max-w-6xl mx-auto px-6">
          <button 
            onClick={() => setCurrentView(AppView.LANDING)}
            className="flex items-center space-x-2 text-gray-500 hover:text-[#00df82] transition-colors mb-12 font-bold group"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm uppercase tracking-[0.2em] font-black">Back to Home</span>
          </button>

          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
            <div className="lg:w-2/3">
              <div className="w-16 h-16 bg-[#00df82]/10 border border-[#00df82]/20 rounded-2xl flex items-center justify-center text-[#00df82] mb-8 shadow-lg">
                {selectedService.icon}
              </div>
              <h1 className="text-5xl md:text-8xl font-black mb-10 leading-[0.9] tracking-tighter uppercase italic">{selectedService.title}</h1>
              <p className="text-2xl md:text-3xl text-gray-400 font-light leading-relaxed mb-16 italic border-l-4 border-[#00df82] pl-8">
                {selectedService.description}
              </p>
              
              <div className="space-y-10 mb-20">
                <h3 className="text-3xl font-black uppercase tracking-tight">Our Approach</h3>
                <p className="text-gray-400 leading-loose text-xl font-light">
                  {selectedService.detailedDescription || selectedService.description}
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
                {selectedService.features?.map((feature, idx) => (
                  <div key={idx} className="flex items-center space-x-4 bg-[#111111] border border-white/5 p-6 rounded-2xl group hover:border-[#00df82]/30 transition-all">
                    <CheckCircle2 size={24} className="text-[#00df82]" />
                    <span className="font-bold uppercase tracking-tight text-white">{feature}</span>
                  </div>
                ))}
              </div>

              <button 
                onClick={() => navigateToContact(`Interest in ${selectedService.title}`)}
                className="bg-[#00df82] text-black px-12 py-6 rounded-full font-black text-xl shadow-[0_20px_60px_rgba(0,223,130,0.3)] hover:scale-105 active:scale-95 transition-all uppercase tracking-tight"
              >
                Get Started with {selectedService.title}
              </button>
            </div>
            
            <div className="lg:w-1/3">
              <div className="sticky top-40 bg-[#111111] border border-white/5 p-10 rounded-[3rem] space-y-8 shadow-2xl">
                <h4 className="text-xl font-black uppercase tracking-tight italic">Why Qalore?</h4>
                <div className="space-y-6">
                  <div className="border-b border-white/5 pb-4">
                    <p className="text-[#00df82] font-black text-2xl tracking-tighter">01.</p>
                    <p className="text-sm text-gray-400 mt-2">Surgical Precision in Code</p>
                  </div>
                  <div className="border-b border-white/5 pb-4">
                    <p className="text-[#00df82] font-black text-2xl tracking-tighter">02.</p>
                    <p className="text-sm text-gray-400 mt-2">AI-Driven Workflows</p>
                  </div>
                  <div>
                    <p className="text-[#00df82] font-black text-2xl tracking-tighter">03.</p>
                    <p className="text-sm text-gray-400 mt-2">SaaS Scalability Experts</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderProjectDetail = () => {
    if (!selectedProject) return null;
    return (
      <div className="pt-32 pb-20 md:pt-40 animate-in fade-in duration-1000">
        <div className="max-w-6xl auto px-6">
          <button 
            onClick={() => setCurrentView(AppView.LANDING)}
            className="flex items-center space-x-2 text-gray-500 hover:text-[#00df82] transition-colors mb-12 font-bold group"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm uppercase tracking-[0.2em] font-black">Back to Portfolio</span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center space-x-3 bg-white/5 px-5 py-2.5 rounded-full border border-white/10 text-[11px] font-black text-gray-400 uppercase tracking-[0.2em] mb-8">
                <Tag size={14} className="text-[#00df82]" />
                <span>{selectedProject.workType}</span>
              </div>
              <h1 className="text-5xl md:text-8xl font-black mb-10 leading-[0.9] tracking-tighter uppercase italic">{selectedProject.title}</h1>
              <p className="text-2xl md:text-3xl text-gray-400 font-light leading-relaxed mb-16 italic border-l-4 border-[#00df82] pl-8">
                {selectedProject.subtitle}
              </p>

              <div className="space-y-10 mb-20">
                <h3 className="text-3xl font-black uppercase tracking-tight">Technical Brief</h3>
                <p className="text-gray-400 leading-loose text-xl font-light">
                  {selectedProject.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 mb-20">
                <div className="bg-[#111111] border border-white/5 p-10 rounded-[3rem] shadow-xl">
                  <p className="text-6xl md:text-7xl font-black text-[#00df82] mb-3 tracking-tighter">{selectedProject.metric1Value}</p>
                  <p className="text-[11px] text-gray-500 font-bold uppercase tracking-[0.2em] leading-tight">{selectedProject.metric1Label}</p>
                </div>
                <div className="bg-[#111111] border border-white/5 p-10 rounded-[3rem] shadow-xl">
                  <p className="text-6xl md:text-7xl font-black text-[#00df82] mb-3 tracking-tighter">{selectedProject.metric2Value}</p>
                  <p className="text-[11px] text-gray-500 font-bold uppercase tracking-[0.2em] leading-tight">{selectedProject.metric2Label}</p>
                </div>
              </div>
              
              <a 
                href={selectedProject.url} 
                target="_blank" 
                className="inline-flex items-center space-x-5 bg-[#00df82] text-black px-12 py-6 rounded-full font-black text-xl shadow-[0_20px_60px_rgba(0,223,130,0.3)] hover:scale-105 active:scale-95 transition-all uppercase tracking-tight"
              >
                <span>VISIT LIVE PLATFORM</span>
                <ExternalLink size={24} />
              </a>
            </div>

            <div className="lg:col-span-5">
              <div className="sticky top-40 space-y-10">
                <div className="aspect-[4/5] rounded-[3.5rem] overflow-hidden border border-white/10 group shadow-[0_50px_100px_rgba(0,0,0,0.8)] bg-[#111111]">
                   {selectedProject.imageUrl ? (
                     <img src={selectedProject.imageUrl} className="w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100" />
                   ) : (
                     <div className="w-full h-full bg-[#111111] flex items-center justify-center text-gray-700 italic text-2xl uppercase font-black">Frame Missing</div>
                   )}
                </div>
                
                <div className="bg-[#111111] border border-white/5 p-10 rounded-[3rem] space-y-6 shadow-2xl">
                  <div className="flex justify-between items-center text-sm border-b border-white/5 pb-6">
                    <span className="text-gray-500 uppercase tracking-[0.2em] font-black text-[10px]">Release Date</span>
                    <div className="flex items-center space-x-2 text-white font-black tracking-tighter">
                      <Calendar size={16} className="text-[#00df82]" />
                      <span>{selectedProject.date}</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center text-sm border-b border-white/5 pb-6">
                    <span className="text-gray-500 uppercase tracking-[0.2em] font-black text-[10px]">Industry Vertical</span>
                    <span className="font-black text-white tracking-tighter uppercase">{selectedProject.workType}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-500 uppercase tracking-[0.2em] font-black text-[10px]">Contractor</span>
                    <span className="font-black text-[#00df82] tracking-tighter uppercase">Qalore Studio</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-[#050505] min-h-screen text-white selection:bg-[#00df82] selection:text-black overflow-x-hidden">
      <Navbar settings={settings} onHomeClick={() => setCurrentView(AppView.LANDING)} onServiceClick={handleServiceClick} onNavClick={handleNavClick} />
      
      {currentView === AppView.ADMIN && (
        <AdminPortal 
          projects={projects} 
          setProjects={setProjects} 
          leads={leads}
          setLeads={setLeads}
          deletedProjects={deletedProjects}
          setDeletedProjects={setDeletedProjects}
          settings={settings}
          setSettings={setSettings}
          onClose={() => setCurrentView(AppView.LANDING)}
          isAuthenticated={isAuthenticated}
          setIsAuthenticated={setIsAuthenticated}
        />
      )}

      <main>
        {currentView === AppView.LANDING && renderLanding()}
        {currentView === AppView.PROJECT_DETAIL && renderProjectDetail()}
        {currentView === AppView.SERVICE_DETAIL && renderServiceDetail()}
        {currentView === AppView.CONTACT && (
          <ContactPage 
            context={contactContext}
            leads={leads}
            setLeads={setLeads}
            onSuccess={() => setCurrentView(AppView.LANDING)}
          />
        )}
      </main>

      <WhatsAppChat />

      <footer className="bg-[#080808] pt-24 pb-12 border-t border-white/5 px-6 relative z-10 font-sans">
        <div className="max-w-7xl mx-auto">
          {/* Main Footer Body */}
          <div className="bg-[#111111] rounded-[3rem] p-12 md:p-16 mb-8 flex flex-col lg:flex-row gap-16 shadow-2xl">
            {/* Contact Cards Section */}
            <div className="flex-1 space-y-6">
              {/* Email Card */}
              <div className="bg-[#1a1a1a] rounded-[2rem] p-6 flex items-center gap-6 border border-white/5 group hover:border-[#00df82]/30 transition-all cursor-pointer">
                <div className="w-14 h-14 bg-[#00df82]/10 rounded-2xl flex items-center justify-center text-[#00df82]">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-gray-400 text-sm font-medium">sales@shopdasilo.com</p>
                </div>
              </div>
              
              {/* Phone Card */}
              <div className="bg-[#1a1a1a] rounded-[2rem] p-6 flex items-start gap-6 border border-white/5 group hover:border-[#00df82]/30 transition-all cursor-pointer">
                <div className="w-14 h-14 bg-[#00df82]/10 rounded-2xl flex items-center justify-center text-[#00df82] shrink-0">
                  <Phone size={24} />
                </div>
                <div className="space-y-1">
                  <p className="text-gray-400 text-sm font-medium">USA:- +1 (888) 714-5706</p>
                  <p className="text-gray-400 text-sm font-medium">India:- +91 9539178905</p>
                </div>
              </div>

              {/* Location Card */}
              <div className="bg-[#1a1a1a] rounded-[2rem] p-6 flex items-center gap-6 border border-white/5 group hover:border-[#00df82]/30 transition-all cursor-pointer">
                <div className="w-14 h-14 bg-[#00df82]/10 rounded-2xl flex items-center justify-center text-[#00df82]">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-gray-400 text-sm font-medium">Oklahoma City, United States</p>
                </div>
              </div>
            </div>

            {/* Links Columns */}
            <div className="flex-[1.5] grid grid-cols-2 sm:grid-cols-3 gap-12">
              {/* Pages */}
              <div className="space-y-6">
                <h4 className="text-[#00df82] font-black uppercase text-sm tracking-widest italic">Pages</h4>
                <ul className="space-y-4">
                  <li><button onClick={() => handleNavClick('#home')} className="text-gray-400 hover:text-white transition-colors text-sm font-medium">Home</button></li>
                  <li><button onClick={() => handleNavClick('#about')} className="text-gray-400 hover:text-white transition-colors text-sm font-medium">About</button></li>
                  <li><button onClick={() => handleNavClick('#services')} className="text-gray-400 hover:text-white transition-colors text-sm font-medium">Services</button></li>
                  <li><button onClick={() => handleNavClick('#projects')} className="text-gray-400 hover:text-white transition-colors text-sm font-medium">Projects</button></li>
                  <li><button onClick={() => handleNavClick('#blog')} className="text-gray-400 hover:text-white transition-colors text-sm font-medium">Blog</button></li>
                  <li><button onClick={() => handleNavClick('#review')} className="text-gray-400 hover:text-white transition-colors text-sm font-medium">Review</button></li>
                  <li><button onClick={() => handleNavClick('#contact')} className="text-gray-400 hover:text-white transition-colors text-sm font-medium">Contact</button></li>
                </ul>
              </div>

              {/* Services */}
              <div className="space-y-6">
                <h4 className="text-[#00df82] font-black uppercase text-sm tracking-widest italic">Services</h4>
                <ul className="space-y-4">
                  <li><button className="text-gray-400 hover:text-white transition-colors text-sm font-medium">Web Development</button></li>
                  <li><button className="text-gray-400 hover:text-white transition-colors text-sm font-medium">App Development</button></li>
                  <li><button className="text-gray-400 hover:text-white transition-colors text-sm font-medium">Web App Development</button></li>
                  <li><button className="text-gray-400 hover:text-white transition-colors text-sm font-medium">Digital Marketing</button></li>
                  <li><button className="text-gray-400 hover:text-white transition-colors text-sm font-medium">AI Chatbot & AI Agent Setup</button></li>
                  <li><button className="text-gray-400 hover:text-white transition-colors text-sm font-medium">AI Automation & Workflow</button></li>
                  <li><button className="text-gray-400 hover:text-white transition-colors text-sm font-medium">Online Course Development</button></li>
                  <li><button className="text-gray-400 hover:text-white transition-colors text-sm font-medium">Content Creation</button></li>
                </ul>
              </div>

              {/* Other Pages */}
              <div className="space-y-6">
                <h4 className="text-[#00df82] font-black uppercase text-sm tracking-widest italic">Other Pages</h4>
                <ul className="space-y-4">
                  <li><button className="text-gray-400 hover:text-white transition-colors text-sm font-medium">Qalore Research</button></li>
                </ul>
              </div>
            </div>
          </div>

          {/* Social & Newsletter Bottom Section */}
          <div className="bg-[#111111] rounded-[3rem] p-12 md:p-16 flex flex-col items-center space-y-10 shadow-xl">
            <div className="space-y-6 text-center">
              <h4 className="text-[#00df82] font-black uppercase text-xs tracking-[0.4em] italic">Follow us:</h4>
              <div className="flex items-center justify-center gap-4">
                <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/5 transition-all"><Facebook size={20} /></a>
                <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/5 transition-all"><Twitter size={20} /></a>
                <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/5 transition-all"><Linkedin size={20} /></a>
                <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/5 transition-all"><Instagram size={20} /></a>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 w-full max-w-xl">
              <input 
                type="email" 
                placeholder="name@email.com" 
                className="flex-1 bg-[#1a1a1a] border border-white/5 rounded-2xl px-8 py-5 text-sm text-white focus:outline-none focus:border-[#00df82]/30 transition-all w-full"
              />
              <button className="bg-[#00df82] text-black px-10 py-5 rounded-2xl font-black text-sm uppercase italic tracking-widest shadow-lg hover:scale-105 active:scale-95 transition-all w-full sm:w-auto">
                Subscribe for newsletter
              </button>
            </div>
          </div>

          {/* Final Copyright Bar */}
          <div className="mt-12 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 px-4">
            <p className="text-[10px] text-gray-600 font-black uppercase tracking-[0.3em] order-3 md:order-2">
              ©2025 | QALORE | ALL RIGHTS RESERVED
            </p>

            <div className="flex items-center gap-12 text-[10px] font-black uppercase tracking-[0.4em] text-gray-400 order-2 md:order-3">
              <a href="#" className="hover:text-white transition-colors">Twitter</a>
              <a href="#" className="hover:text-white transition-colors">Linkedin</a>
              <a href="#" className="hover:text-white transition-colors">Github</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
