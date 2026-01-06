
import React, { useState } from 'react';
import { 
  X, 
  Plus, 
  Trash2, 
  ExternalLink, 
  Save, 
  LayoutDashboard, 
  Briefcase, 
  LogOut, 
  PlusCircle,
  FileEdit,
  Mail,
  Lock,
  Settings as SettingsIcon,
  Image as ImageIcon,
  Upload,
  RotateCcw,
  ArchiveX,
  Users,
  SendHorizontal,
  Tag,
  Phone,
  Zap
} from 'lucide-react';
import { Project, SiteSettings, Lead } from '../types';

interface AdminPortalProps {
  projects: Project[];
  setProjects: (projects: Project[]) => void;
  leads: Lead[];
  setLeads: (leads: Lead[]) => void;
  deletedProjects: Project[];
  setDeletedProjects: (projects: Project[]) => void;
  settings: SiteSettings;
  setSettings: (settings: SiteSettings) => void;
  onClose: () => void;
  isAuthenticated: boolean;
  setIsAuthenticated: (val: boolean) => void;
}

const AdminPortal: React.FC<AdminPortalProps> = ({ 
  projects, setProjects, leads, setLeads, deletedProjects, setDeletedProjects, settings, setSettings, onClose, isAuthenticated, setIsAuthenticated 
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState(false);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'projects' | 'settings' | 'trash' | 'leads'>('dashboard');
  const [editingProject, setEditingProject] = useState<Partial<Project> | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === 'shineadil7@gmail.com' && password === 'admin123') {
      setIsAuthenticated(true);
      setLoginError(false);
    } else {
      setLoginError(true);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, type: 'project' | 'logo') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        if (type === 'project' && editingProject) {
          setEditingProject({...editingProject, imageUrl: base64});
        } else if (type === 'logo') {
          setSettings({...settings, logoUrl: base64});
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddProject = () => {
    setEditingProject({
      id: Date.now().toString(),
      title: '',
      subtitle: '',
      description: '',
      date: new Date().toISOString().split('T')[0],
      workType: '',
      url: '',
      metric1Value: '',
      metric1Label: '',
      metric2Value: '',
      metric2Label: ''
    });
  };

  const handleSaveProject = () => {
    if (!editingProject) return;
    const exists = projects.find(p => p.id === editingProject.id);
    if (exists) {
      setProjects(projects.map(p => p.id === editingProject.id ? (editingProject as Project) : p));
    } else {
      setProjects([...projects, editingProject as Project]);
    }
    setEditingProject(null);
  };

  const handleDeleteProject = (id: string) => {
    if (confirm('Are you sure you want to move this project to Trash?')) {
      const projectToDelete = projects.find(p => p.id === id);
      if (projectToDelete) {
        setProjects(projects.filter(p => p.id !== id));
        setDeletedProjects([...deletedProjects, projectToDelete]);
      }
    }
  };

  const handleRestoreProject = (id: string) => {
    const projectToRestore = deletedProjects.find(p => p.id === id);
    if (projectToRestore) {
      setDeletedProjects(deletedProjects.filter(p => p.id !== id));
      setProjects([...projects, projectToRestore]);
    }
  };

  const handlePermanentDelete = (id: string) => {
    if (confirm('WARNING: This will permanently remove the data. Proceed?')) {
      setDeletedProjects(deletedProjects.filter(p => p.id !== id));
    }
  };

  const handleDeleteLead = (id: string) => {
    if (confirm('Are you sure you want to remove this inquiry? This action cannot be undone.')) {
      setLeads(leads.filter(l => l.id !== id));
    }
  };

  const handleDraftEmail = (lead: Lead) => {
    // Constructing the mailto link components
    const subject = encodeURIComponent(`Regarding your inquiry at Qalore - ${lead.interest}`);
    const body = encodeURIComponent(`Hi ${lead.name},\n\nThank you for reaching out to Qalore. We've received your inquiry regarding "${lead.interest}" and the ${lead.plan}.\n\nI've reviewed your brief: "${lead.message}"\n\nI'd love to jump on a quick discovery call to discuss how our senior architecture can bring this vision to life. Are you available for a 15-minute sync this week?\n\nBest regards,\n\nAdil Shine\nSenior Solutions Architect, Qalore Studio`);
    
    // Using window.open for better cross-browser compatibility with mailto
    window.open(`mailto:${lead.email}?subject=${subject}&body=${body}`, '_self');
    
    // Update local status to contacted
    setLeads(leads.map(l => l.id === lead.id ? { ...l, status: 'contacted' } : l));
  };

  if (!isAuthenticated) {
    return (
      <div className="fixed inset-0 z-[100] bg-black flex items-center justify-center p-6 animate-in fade-in duration-300">
        <button onClick={onClose} className="absolute top-8 right-8 text-gray-400 hover:text-white transition-colors">
          <X size={32} />
        </button>
        <div className="w-full max-w-md bg-[#111111] border border-white/10 rounded-[2rem] p-10 shadow-2xl relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#00df82]/10 rounded-full blur-[100px] md:blur-[150px] opacity-10"></div>
          <div className="flex flex-col items-center mb-8 relative z-10">
            <div className="w-16 h-16 bg-[#00df82]/10 rounded-2xl flex items-center justify-center text-[#00df82] mb-4 border border-[#00df82]/20">
              <Lock size={32} />
            </div>
            <h2 className="text-3xl font-bold text-white uppercase tracking-tighter italic">Admin Access</h2>
            <p className="text-gray-500 text-sm mt-2">Secure management for Qalore</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-5 relative z-10">
            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-2 ml-1">Admin Email</label>
              <div className="relative">
                <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={`w-full bg-black border ${loginError ? 'border-red-500' : 'border-white/10'} rounded-xl pl-12 pr-4 py-4 focus:outline-none focus:border-[#00df82] transition-colors text-sm`} placeholder="Enter authorized Gmail..." required />
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-2 ml-1">Access Key</label>
              <div className="relative">
                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className={`w-full bg-black border ${loginError ? 'border-red-500' : 'border-white/10'} rounded-xl pl-12 pr-4 py-4 focus:outline-none focus:border-[#00df82] transition-colors text-sm`} placeholder="Enter password..." required />
              </div>
              {loginError && <p className="text-red-500 text-[10px] font-bold mt-3 text-center uppercase tracking-wider animate-pulse">Unauthorized: Access denied.</p>}
            </div>
            <button className="w-full bg-[#00df82] text-black font-bold py-4 rounded-xl transition-all active:scale-95 hover:brightness-110 green-glow mt-2">AUTHENTICATE</button>
          </form>
          <p className="mt-8 text-center text-gray-600 text-[10px] uppercase tracking-widest font-bold">Authorized Personnel Only</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] bg-black flex flex-col animate-in fade-in duration-300 overflow-hidden">
      <header className="h-20 border-b border-white/5 bg-[#050505] flex items-center justify-between px-8">
        <div className="flex items-center space-x-4">
          <div className="w-10 h-10 bg-[#00df82] rounded-lg flex items-center justify-center text-black font-bold italic">Q</div>
          <span className="font-bold tracking-tight text-xl uppercase italic">Admin Suite</span>
        </div>
        <div className="flex items-center space-x-4">
          <div className="hidden md:flex flex-col items-end mr-4">
            <span className="text-xs font-bold text-white">{email}</span>
            <span className="text-[10px] text-[#00df82] uppercase tracking-widest font-black italic">Root Administrator</span>
          </div>
          <button onClick={() => setIsAuthenticated(false)} className="text-xs font-bold text-gray-500 hover:text-white transition-colors flex items-center space-x-2">
            <span>SIGN OUT</span><LogOut size={14} />
          </button>
          <button onClick={onClose} className="w-10 h-10 flex items-center justify-center bg-white/5 border border-white/10 rounded-full text-gray-400 hover:text-white transition-all">
            <X size={20} />
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        <aside className="w-64 border-r border-white/5 bg-[#080808] p-6 hidden md:flex flex-col space-y-2">
          <button onClick={() => setActiveTab('dashboard')} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${activeTab === 'dashboard' ? 'bg-[#00df82]/10 text-[#00df82]' : 'text-gray-500 hover:bg-white/5'}`}>
            <LayoutDashboard size={18} /><span>Dashboard</span>
          </button>
          <button onClick={() => setActiveTab('projects')} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${activeTab === 'projects' ? 'bg-[#00df82]/10 text-[#00df82]' : 'text-gray-500 hover:bg-white/5'}`}>
            <Briefcase size={18} /><span>Projects</span>
          </button>
          <button onClick={() => setActiveTab('leads')} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${activeTab === 'leads' ? 'bg-[#00df82]/10 text-[#00df82]' : 'text-gray-500 hover:bg-white/5'}`}>
            <Users size={18} /><span>Inquiries</span>
          </button>
          <button onClick={() => setActiveTab('trash')} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${activeTab === 'trash' ? 'bg-[#00df82]/10 text-[#00df82]' : 'text-gray-500 hover:bg-white/5'}`}>
            <ArchiveX size={18} /><span>Trash</span>
          </button>
          <button onClick={() => setActiveTab('settings')} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${activeTab === 'settings' ? 'bg-[#00df82]/10 text-[#00df82]' : 'text-gray-500 hover:bg-white/5'}`}>
            <SettingsIcon size={18} /><span>Settings</span>
          </button>
        </aside>

        <main className="flex-1 overflow-y-auto p-8 bg-[#050505]">
          {activeTab === 'dashboard' && (
            <div className="max-w-4xl mx-auto animate-in slide-in-from-bottom-4 duration-500 text-center py-20">
              <h1 className="text-5xl font-bold mb-4 text-gradient uppercase italic tracking-tighter">System Overview.</h1>
              <p className="text-gray-500 mb-12">Manage your high-performance portfolio and lead generation pipeline.</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div onClick={() => setActiveTab('projects')} className="bg-[#111111] border border-white/5 p-10 rounded-[2.5rem] cursor-pointer hover:border-[#00df82]/30 transition-all">
                  <Briefcase size={40} className="text-[#00df82] mb-4 mx-auto" />
                  <h3 className="text-xl font-bold uppercase italic">Projects</h3>
                  <p className="text-gray-500 text-sm mt-2">{projects.length} Active</p>
                </div>
                <div onClick={() => setActiveTab('leads')} className="bg-[#111111] border border-white/5 p-10 rounded-[2.5rem] cursor-pointer hover:border-[#00df82]/30 transition-all">
                  <Users size={40} className="text-[#00df82] mb-4 mx-auto" />
                  <h3 className="text-xl font-bold uppercase italic">Leads</h3>
                  <p className="text-gray-500 text-sm mt-2">{leads.length} Inquiries</p>
                </div>
                <div onClick={() => setActiveTab('trash')} className="bg-[#111111] border border-white/5 p-10 rounded-[2.5rem] cursor-pointer hover:border-red-500/30 transition-all">
                  <ArchiveX size={40} className="text-red-500 mb-4 mx-auto" />
                  <h3 className="text-xl font-bold uppercase italic">Trash</h3>
                  <p className="text-gray-500 text-sm mt-2">{deletedProjects.length} Items</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'leads' && (
            <div className="max-w-6xl mx-auto animate-in slide-in-from-bottom-4 duration-500">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h1 className="text-3xl font-bold uppercase italic tracking-tighter">Inbound Leads</h1>
                  <p className="text-sm text-gray-500 mt-1">Manage inquiries and draft follow-up emails instantly.</p>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-6">
                {leads.length === 0 ? (
                  <div className="py-20 text-center bg-[#111111] rounded-[2rem] border border-white/5">
                    <Users size={48} className="mx-auto text-gray-700 mb-4" />
                    <p className="text-gray-500 italic uppercase tracking-widest text-xs font-bold">No leads found</p>
                  </div>
                ) : (
                  leads.map(lead => (
                    <div key={lead.id} className="bg-[#111111] border border-white/5 p-8 rounded-[2rem] flex flex-col md:flex-row md:items-center justify-between gap-6 transition-all hover:border-[#00df82]/30">
                      <div className="space-y-3">
                        <div className="flex items-center space-x-3">
                          <span className="text-2xl font-black text-white uppercase italic">{lead.name}</span>
                          <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                            lead.status === 'new' ? 'bg-[#00df82]/20 text-[#00df82]' : 'bg-gray-800 text-gray-400'
                          }`}>
                            {lead.status}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-4 text-sm font-medium">
                          <div className="flex items-center space-x-2 text-gray-400">
                            <Mail size={14} className="text-[#00df82]" />
                            <span>{lead.email}</span>
                          </div>
                          <div className="flex items-center space-x-2 text-gray-400">
                            <Phone size={14} className="text-[#00df82]" />
                            <span>{lead.phone}</span>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <div className="flex items-center space-x-2 text-xs text-gray-300 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
                            <Tag size={12} className="text-[#00df82]" />
                            <span>Source: <strong>{lead.interest}</strong></span>
                          </div>
                          <div className="flex items-center space-x-2 text-xs text-gray-300 bg-[#00df82]/5 px-3 py-1.5 rounded-full border border-[#00df82]/10">
                            <Zap size={12} className="text-[#00df82]" />
                            <span>Plan: <strong>{lead.plan}</strong></span>
                          </div>
                        </div>
                        <p className="text-gray-500 text-sm border-l-2 border-[#00df82]/30 pl-4 py-1 mt-2 italic">
                          "{lead.message}"
                        </p>
                      </div>
                      <div className="flex flex-col sm:flex-row items-center gap-4">
                        <div className="flex flex-col items-center sm:items-end">
                          <span className="text-[10px] text-gray-600 font-bold uppercase tracking-widest">{lead.date}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button 
                            onClick={() => handleDraftEmail(lead)}
                            className="bg-[#00df82] text-black px-6 py-3 rounded-xl font-black text-xs flex items-center space-x-2 shadow-[0_10px_30px_rgba(0,223,130,0.15)] hover:scale-105 active:scale-95 transition-all uppercase italic"
                            title="Draft professional reply"
                          >
                            <SendHorizontal size={14} />
                            <span>Draft Mail</span>
                          </button>
                          <button 
                            onClick={() => handleDeleteLead(lead.id)}
                            className="w-10 h-10 flex items-center justify-center bg-white/5 text-gray-500 hover:bg-red-500 hover:text-white rounded-xl transition-all"
                            title="Delete inquiry"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {activeTab === 'projects' && (
            <div className="max-w-6xl mx-auto animate-in slide-in-from-bottom-4 duration-500">
              <div className="flex justify-between items-center mb-8">
                <div><h1 className="text-3xl font-bold uppercase italic tracking-tighter">Project Library</h1></div>
                <button onClick={handleAddProject} className="bg-[#00df82] text-black px-6 py-3 rounded-xl font-bold flex items-center space-x-2"><Plus size={18} /><span>ADD PROJECT</span></button>
              </div>
              <div className="grid grid-cols-1 gap-4">
                {projects.map(p => (
                  <div key={p.id} className="bg-[#111111] border border-white/5 p-6 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 group hover:border-[#00df82]/30 transition-all">
                    <div className="w-20 h-20 bg-black rounded-xl overflow-hidden flex-shrink-0 border border-white/10">
                      {p.imageUrl ? <img src={p.imageUrl} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center"><ImageIcon size={24} className="text-gray-700" /></div>}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xl font-bold uppercase italic">{p.title}</h4>
                      <p className="text-gray-500 text-sm">{p.subtitle || 'Case Study'}</p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <button onClick={() => setEditingProject(p)} className="w-10 h-10 flex items-center justify-center bg-white/5 rounded-full hover:bg-[#00df82] hover:text-black transition-all"><FileEdit size={18} /></button>
                      <button onClick={() => handleDeleteProject(p.id)} className="w-10 h-10 flex items-center justify-center bg-white/5 rounded-full hover:bg-red-500 hover:text-white transition-all"><Trash2 size={18} /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'trash' && (
            <div className="max-w-6xl mx-auto animate-in slide-in-from-bottom-4 duration-500">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h1 className="text-3xl font-bold uppercase italic tracking-tighter">Trash Bin</h1>
                  <p className="text-sm text-gray-500 mt-1">Items here are removed from the public site but can be restored.</p>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4">
                {deletedProjects.length === 0 ? (
                  <div className="py-20 text-center bg-[#111111] rounded-[2rem] border border-white/5">
                    <ArchiveX size={48} className="mx-auto text-gray-700 mb-4" />
                    <p className="text-gray-500 italic uppercase tracking-widest text-xs font-bold">Trash is empty</p>
                  </div>
                ) : (
                  deletedProjects.map(p => (
                    <div key={p.id} className="bg-[#111111] border border-white/5 p-6 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 transition-all opacity-70 hover:opacity-100">
                      <div className="w-20 h-20 bg-black rounded-xl overflow-hidden flex-shrink-0 border border-white/10 grayscale">
                        {p.imageUrl ? <img src={p.imageUrl} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center"><ImageIcon size={24} className="text-gray-700" /></div>}
                      </div>
                      <div className="flex-1">
                        <h4 className="text-xl font-bold text-gray-400 italic uppercase">{p.title}</h4>
                        <p className="text-gray-600 text-sm">Deleted Project</p>
                      </div>
                      <div className="flex items-center space-x-3">
                        <button onClick={() => handleRestoreProject(p.id)} className="px-5 py-2 flex items-center space-x-2 bg-[#00df82]/10 text-[#00df82] rounded-full hover:bg-[#00df82] hover:text-black transition-all text-xs font-bold uppercase tracking-widest">
                          <RotateCcw size={14} /><span>RESTORE</span>
                        </button>
                        <button onClick={() => handlePermanentDelete(p.id)} className="w-10 h-10 flex items-center justify-center bg-red-500/10 text-red-500 rounded-full hover:bg-red-500 hover:text-white transition-all">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="max-w-4xl mx-auto animate-in slide-in-from-bottom-4 duration-500">
              <h1 className="text-3xl font-bold mb-8 uppercase italic tracking-tighter">Global Settings</h1>
              <div className="bg-[#111111] border border-white/5 p-10 rounded-[2.5rem] space-y-10">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-4 italic">Website Logo</label>
                  <div className="flex flex-col sm:flex-row items-center gap-8">
                    <div className="w-40 h-40 bg-black rounded-[2rem] border border-white/10 flex items-center justify-center p-4 relative overflow-hidden group">
                      {settings.logoUrl ? <img src={settings.logoUrl} className="max-w-full max-h-full object-contain" /> : <div className="text-gray-700 uppercase italic font-black">No Logo</div>}
                      <label className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center cursor-pointer transition-opacity">
                        <Upload size={24} className="text-[#00df82]" />
                        <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, 'logo')} />
                      </label>
                    </div>
                    <div className="flex-1 space-y-4 w-full">
                      <div className="flex justify-between">
                        <span className="text-sm font-bold uppercase tracking-tight italic">Logo Scale</span>
                        <span className="text-[#00df82] font-black italic">{settings.logoSize}%</span>
                      </div>
                      <input 
                        type="range" min="1" max="100" value={settings.logoSize} 
                        onChange={(e) => setSettings({...settings, logoSize: parseInt(e.target.value)})}
                        className="w-full h-1.5 bg-black rounded-lg appearance-none cursor-pointer accent-[#00df82]"
                      />
                      <p className="text-xs text-gray-500 italic">Adjust the visual weight of your brand identity on the navbar.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {editingProject && (
        <div className="fixed inset-0 z-[110] bg-black/80 backdrop-blur-sm flex items-center justify-center p-6 animate-in zoom-in duration-300">
          <div className="w-full max-w-4xl bg-[#111111] border border-white/10 rounded-[2.5rem] p-10 max-h-[90vh] overflow-y-auto relative">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold uppercase italic tracking-tighter">{editingProject.id ? 'Edit Case Study' : 'New Case Study'}</h2>
              <button onClick={() => setEditingProject(null)} className="text-gray-500 hover:text-white"><X size={24} /></button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Media Section */}
              <div className="md:col-span-1 space-y-4">
                <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest">Project Visual</label>
                <div className="aspect-square bg-black border border-white/10 rounded-2xl flex items-center justify-center relative overflow-hidden group">
                   {editingProject.imageUrl ? <img src={editingProject.imageUrl} className="w-full h-full object-cover" /> : <div className="text-gray-700 italic uppercase">Upload Frame</div>}
                   <label className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center cursor-pointer transition-opacity">
                     <Upload size={24} className="text-[#00df82]" />
                     <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, 'project')} />
                   </label>
                </div>
                <p className="text-[10px] text-gray-600 italic">High-resolution mockups recommended (16:9 or 4:3).</p>
              </div>

              {/* Form Section */}
              <div className="md:col-span-2 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="col-span-2">
                    <label className="block text-[10px] font-bold text-gray-500 mb-2 uppercase tracking-widest">Main Title</label>
                    <input className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:border-[#00df82] outline-none" value={editingProject.title} onChange={e => setEditingProject({...editingProject, title: e.target.value})} />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-[10px] font-bold text-gray-500 mb-2 uppercase tracking-widest">Subtitle (Short Summary)</label>
                    <input className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:border-[#00df82] outline-none" value={editingProject.subtitle} onChange={e => setEditingProject({...editingProject, subtitle: e.target.value})} placeholder="e.g. Full Brand Revamp for DaSilo" />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-[10px] font-bold text-[#00df82] mb-2 uppercase tracking-widest">Project URL / Live Link</label>
                    <input className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:border-[#00df82] outline-none" value={editingProject.url} onChange={e => setEditingProject({...editingProject, url: e.target.value})} placeholder="https://example.com" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 mb-2 uppercase tracking-widest">Industry</label>
                    <input className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:border-[#00df82] outline-none" value={editingProject.workType} onChange={e => setEditingProject({...editingProject, workType: e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 mb-2 uppercase tracking-widest">Timeline</label>
                    <input type="date" className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:border-[#00df82] outline-none" value={editingProject.date} onChange={e => setEditingProject({...editingProject, date: e.target.value})} />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6 border-t border-white/5 pt-6">
                  <div>
                    <label className="block text-[10px] font-bold text-[#00df82] mb-2 uppercase tracking-widest">Metric 1 Value</label>
                    <input className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:border-[#00df82] outline-none" placeholder="40%" value={editingProject.metric1Value} onChange={e => setEditingProject({...editingProject, metric1Value: e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 mb-2 uppercase tracking-widest">Metric 1 Label</label>
                    <input className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:border-[#00df82] outline-none" placeholder="Increase in traffic" value={editingProject.metric1Label} onChange={e => setEditingProject({...editingProject, metric1Label: e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-[#00df82] mb-2 uppercase tracking-widest">Metric 2 Value</label>
                    <input className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:border-[#00df82] outline-none" placeholder="70%" value={editingProject.metric2Value} onChange={e => setEditingProject({...editingProject, metric2Value: e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 mb-2 uppercase tracking-widest">Metric 2 Label</label>
                    <input className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:border-[#00df82] outline-none" placeholder="Keyword growth" value={editingProject.metric2Label} onChange={e => setEditingProject({...editingProject, metric2Label: e.target.value})} />
                  </div>
                </div>

                <div className="col-span-2">
                  <label className="block text-[10px] font-bold text-gray-500 mb-2 uppercase tracking-widest">Detailed Brief</label>
                  <textarea rows={4} className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:border-[#00df82] outline-none resize-none" value={editingProject.description} onChange={e => setEditingProject({...editingProject, description: e.target.value})} />
                </div>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-white/5 flex justify-end">
              <button onClick={handleSaveProject} className="bg-[#00df82] text-black px-12 py-4 rounded-xl font-bold flex items-center space-x-2 transition-all active:scale-95 shadow-[0_0_30px_rgba(0,223,130,0.2)] uppercase italic">
                <Save size={20} /><span>COMMIT CASE STUDY</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPortal;
