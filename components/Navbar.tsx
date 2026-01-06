
import React, { useState, useRef, useEffect } from 'react';
import { NAV_ITEMS, SERVICES_DATA } from '../constants';
import { ArrowUpRight, Menu, X, ChevronDown } from 'lucide-react';
import { SiteSettings, Service } from '../types';

interface NavbarProps {
  settings: SiteSettings;
  onHomeClick: () => void;
  onServiceClick: (service: Service) => void;
  onNavClick: (href: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ settings, onHomeClick, onServiceClick, onNavClick }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close desktop dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLinkClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    onNavClick(href);
    setIsOpen(false);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 px-4 md:px-6 py-4 md:py-6 flex items-center justify-between pointer-events-none">
        {/* Logo */}
        <div 
          className="flex items-center space-x-2 pointer-events-auto cursor-pointer"
          onClick={onHomeClick}
        >
          {settings.logoUrl ? (
            <img 
              src={settings.logoUrl} 
              alt="Logo" 
              style={{ height: `${settings.logoSize * 1.2}px`, width: 'auto' }} 
              className="object-contain transition-all duration-300 ease-out"
            />
          ) : (
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 flex items-center justify-center relative">
                  <div className="absolute inset-0 border-2 border-white rounded-full opacity-80"></div>
                  <div className="w-1.5 h-1.5 bg-white rounded-full absolute bottom-1 right-1"></div>
                  <span className="text-xl font-bold ml-10">Qalore</span>
              </div>
            </div>
          )}
        </div>

        {/* Desktop Nav Menu */}
        <div className="hidden lg:flex items-center bg-black/40 backdrop-blur-xl border border-white/10 px-2 py-1.5 rounded-full pointer-events-auto relative">
          {NAV_ITEMS.map((item) => {
            if (item.label === 'SERVICES') {
              return (
                <div key={item.label} className="relative group" ref={dropdownRef}>
                  <button
                    onClick={() => setIsServicesOpen(!isServicesOpen)}
                    onMouseEnter={() => setIsServicesOpen(true)}
                    className={`px-5 py-2 text-xs font-semibold rounded-full transition-all duration-300 flex items-center space-x-1.5 ${
                      isServicesOpen ? 'text-[#00df82]' : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown size={14} className={`transition-transform duration-300 ${isServicesOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {/* Desktop Dropdown Panel */}
                  <div 
                    onMouseLeave={() => setIsServicesOpen(false)}
                    className={`absolute top-full left-1/2 -translate-x-1/2 mt-4 w-[600px] bg-[#0d0d0d] border border-white/10 rounded-[2rem] p-6 shadow-2xl transition-all duration-300 origin-top ${
                      isServicesOpen ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 -translate-y-4 pointer-events-none'
                    }`}
                  >
                    <div className="grid grid-cols-2 gap-4">
                      {SERVICES_DATA.map((service, idx) => (
                        <button 
                          key={idx} 
                          onClick={() => {
                            onServiceClick(service);
                            setIsServicesOpen(false);
                          }}
                          className="flex items-start space-x-4 p-4 rounded-2xl hover:bg-white/5 transition-colors group/item text-left w-full"
                        >
                          <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-gray-500 group-hover/item:text-[#00df82] group-hover/item:bg-[#00df82]/10 transition-all">
                            {service.icon}
                          </div>
                          <div>
                            <h4 className="text-sm font-bold text-white mb-1 group-hover/item:text-[#00df82] transition-colors">{service.title}</h4>
                            <p className="text-[10px] text-gray-500 leading-relaxed line-clamp-2">{service.description}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className={`px-5 py-2 text-xs font-semibold rounded-full transition-all duration-300 ${
                  item.label === 'HOME' ? 'bg-[#00df82]/10 text-[#00df82]' : 'text-gray-400 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-3 pointer-events-auto">
          <button 
            onClick={(e) => handleLinkClick(e, '#contact')}
            className="hidden sm:flex bg-gradient-to-r from-[#00b067] to-[#00df82] hover:opacity-90 px-5 md:px-6 py-2.5 rounded-full items-center space-x-2 text-sm font-bold text-black transition-transform active:scale-95 green-glow"
          >
            <span>BOOK A CALL</span>
            <ArrowUpRight size={18} strokeWidth={3} />
          </button>
          
          {/* Mobile Toggle */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden w-10 h-10 flex items-center justify-center bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-40 bg-black/98 backdrop-blur-2xl lg:hidden transition-transform duration-500 ease-in-out ${isOpen ? 'translate-y-0' : '-translate-y-full'}`}>
        <div className="flex flex-col items-center justify-center h-full space-y-6 pt-20 px-6 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            if (item.label === 'SERVICES') {
              return (
                <div key={item.label} className="w-full flex flex-col items-center">
                  <button
                    onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
                    className="text-4xl font-black text-gray-400 hover:text-[#00df82] transition-colors uppercase italic flex items-center space-x-4"
                  >
                    <span>{item.label}</span>
                    <ChevronDown size={24} className={`transition-transform duration-300 ${isMobileServicesOpen ? 'rotate-180' : ''}`} />
                  </button>
                  
                  {/* Mobile Services Accordion */}
                  <div className={`grid transition-all duration-500 ease-in-out overflow-hidden ${
                    isMobileServicesOpen ? 'grid-rows-[1fr] opacity-100 mt-8' : 'grid-rows-[0fr] opacity-0'
                  }`}>
                    <div className="min-h-0 grid grid-cols-1 gap-4 w-full max-w-sm">
                      {SERVICES_DATA.map((service, idx) => (
                        <button 
                          key={idx} 
                          onClick={() => {
                            onServiceClick(service);
                            setIsOpen(false);
                            setIsMobileServicesOpen(false);
                          }}
                          className="flex items-center space-x-4 p-4 bg-white/5 border border-white/10 rounded-2xl w-full text-left"
                        >
                          <div className="w-10 h-10 bg-[#00df82]/10 rounded-xl flex items-center justify-center text-[#00df82]">
                            {service.icon}
                          </div>
                          <span className="text-sm font-bold text-white uppercase tracking-tight">{service.title}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className="text-4xl font-black text-gray-400 hover:text-[#00df82] transition-colors uppercase italic"
              >
                {item.label}
              </a>
            );
          })}
          
          <button 
            onClick={(e) => handleLinkClick(e, '#contact')}
            className="mt-8 bg-[#00df82] text-black px-12 py-5 rounded-full text-xl font-black flex items-center space-x-2 shadow-[0_20px_40px_rgba(0,223,130,0.3)]"
          >
            <span>BOOK A CALL</span>
            <ArrowUpRight size={24} />
          </button>
        </div>
      </div>
    </>
  );
};

export default Navbar;
