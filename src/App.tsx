import { useState } from 'react';
import {
  LayoutDashboard,
  ClipboardCheck,
  Thermometer,
  GitBranch,
  AlertTriangle,
  Truck,
  GraduationCap,
  Menu,
  X,
  ChevronRight,
  LogOut,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Dashboard from './modules/dashboard';
import Audits from './modules/audits';
import Temperature from './modules/temperature';
import Traceability from './modules/traceability';
import Deviations from './modules/deviations';
import Suppliers from './modules/suppliers';
import Training from './modules/training';

type Module = 'dashboard' | 'audits' | 'temperature' | 'traceability' | 'deviations' | 'suppliers' | 'training';

const NAV_ITEMS: { id: Module; label: string; icon: React.ElementType; section: string }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, section: 'Übersicht' },
  { id: 'audits', label: 'IFS Audits', icon: ClipboardCheck, section: 'Qualität' },
  { id: 'temperature', label: 'Temperatur / CCP', icon: Thermometer, section: 'Qualität' },
  { id: 'traceability', label: 'Rückverfolgbarkeit', icon: GitBranch, section: 'Qualität' },
  { id: 'deviations', label: 'Abweichungen', icon: AlertTriangle, section: 'Qualität' },
  { id: 'suppliers', label: 'Lieferanten', icon: Truck, section: 'Management' },
  { id: 'training', label: 'Schulungen', icon: GraduationCap, section: 'Management' },
];

const MODULE_LABELS: Record<Module, string> = {
  dashboard: 'Dashboard',
  audits: 'IFS Audits',
  temperature: 'Temperatur / CCP',
  traceability: 'Rückverfolgbarkeit',
  deviations: 'Abweichungen',
  suppliers: 'Lieferanten',
  training: 'Schulungen',
};

export default function App() {
  const [activeModule, setActiveModule] = useState<Module>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );

  const sections = [...new Set(NAV_ITEMS.map((i) => i.section))];

  const renderModule = () => {
    switch (activeModule) {
      case 'dashboard': return <Dashboard onNavigate={setActiveModule} />;
      case 'audits': return <Audits />;
      case 'temperature': return <Temperature />;
      case 'traceability': return <Traceability />;
      case 'deviations': return <Deviations />;
      case 'suppliers': return <Suppliers />;
      case 'training': return <Training />;
    }
  };

  return (
    <div className="flex h-screen bg-surface-50 text-surface-900 font-sans overflow-hidden">
      {/* Mobile backdrop */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-10 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <AnimatePresence mode="wait">
        {sidebarOpen && (
          <motion.aside
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed md:relative w-72 bg-surface-900 flex flex-col z-20 shrink-0 shadow-2xl h-full"
          >
            <div className="p-8 border-b border-white/5">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary-600 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-primary-500/20">
                  B
                </div>
                <div>
                  <h1 className="font-display font-black text-lg uppercase tracking-tight leading-none text-white">
                    Bereket
                  </h1>
                  <p className="micro-label !text-primary-500 mt-1">QMS Pro</p>
                  <p className="text-[11px] text-white/50 font-medium mt-1.5">IFS Food v8 Ready</p>
                </div>
              </div>
            </div>

            <nav className="flex-1 overflow-y-auto px-6 py-4 space-y-1">
              {sections.map((section) => (
                <div key={section}>
                  <div className="micro-label px-3 py-4 !text-white/30">{section}</div>
                  {NAV_ITEMS.filter((i) => i.section === section).map((item) => {
                    const Icon = item.icon;
                    const isActive = activeModule === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setActiveModule(item.id);
                          if (window.innerWidth < 768) setSidebarOpen(false);
                        }}
                        className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all text-left ${
                          isActive
                            ? 'bg-white/10 text-primary-500 font-bold'
                            : 'hover:bg-white/5 text-surface-400'
                        }`}
                      >
                        <Icon size={18} className={isActive ? 'text-primary-500' : ''} />
                        <span className="text-xs font-semibold">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              ))}
            </nav>

            <div className="p-6 border-t border-white/5">
              <p className="text-[11px] text-white/30 text-center">
                © Bereket GmbH &{' '}
                <a
                  href="https://www.nextlumen.ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="italic underline hover:text-primary-400 transition-colors"
                >
                  nextlumen.ai
                </a>
              </p>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main */}
      <main className="flex-1 flex flex-col min-w-0 relative h-full">
        <header className="h-16 md:h-20 bg-white/70 backdrop-blur-md border-b border-surface-200 flex items-center justify-between px-4 md:px-10 shrink-0 z-10 sticky top-0">
          <div className="flex items-center gap-6">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2.5 hover:bg-surface-100 rounded-xl transition-colors text-surface-600"
            >
              {sidebarOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
            <div className="hidden sm:flex items-center text-xs font-bold uppercase tracking-widest text-surface-400">
              <span
                className="hover:text-primary-600 cursor-pointer transition-colors"
                onClick={() => setActiveModule('dashboard')}
              >
                Bereket QMS
              </span>
              <ChevronRight size={14} className="mx-2 opacity-50" />
              <span className="text-surface-900">{MODULE_LABELS[activeModule]}</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-3 text-right border-r border-surface-200 pr-6">
              <div>
                <p className="micro-label mb-0.5">Eingeloggt als</p>
                <p className="text-xs font-bold text-surface-900">Lokaler Nutzer</p>
              </div>
              <button
                onClick={() => window.location.reload()}
                className="p-2.5 text-surface-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                title="Abmelden"
              >
                <LogOut size={18} />
              </button>
            </div>
            <button className="bg-primary-600 text-white px-4 md:px-8 py-2.5 md:py-3 rounded-2xl micro-label hover:bg-black transition-all shadow-lg active:scale-95">
              EXPORT
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto">
          {renderModule()}
        </div>

        <footer className="h-12 bg-white border-t border-surface-200 px-4 md:px-10 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            <span className="micro-label">System Online</span>
          </div>
          <div className="micro-label !text-surface-300 hidden md:block">BEREKET QMS &copy; 2025</div>
        </footer>
      </main>
    </div>
  );
}
