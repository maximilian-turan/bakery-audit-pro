import {
  ClipboardCheck,
  Thermometer,
  GitBranch,
  AlertTriangle,
  Truck,
  GraduationCap,
  TrendingUp,
  CheckCircle2,
  Clock,
  AlertCircle,
} from 'lucide-react';
import { motion } from 'motion/react';

type Module = 'dashboard' | 'audits' | 'temperature' | 'traceability' | 'deviations' | 'suppliers' | 'training';

interface Props {
  onNavigate: (module: Module) => void;
}

const MODULES = [
  {
    id: 'audits' as Module,
    label: 'IFS Audits',
    description: 'Jahresaudit-Vorbereitung, KO-Kriterien, Bewertungen',
    icon: ClipboardCheck,
    status: 'Bereit',
    statusColor: 'text-emerald-600 bg-emerald-50',
    kpi: '0 Audits',
  },
  {
    id: 'temperature' as Module,
    label: 'Temperatur / CCP',
    description: 'HACCP-Messpunkte, Grenzwertüberwachung, Protokolle',
    icon: Thermometer,
    status: 'In Entwicklung',
    statusColor: 'text-orange-600 bg-orange-50',
    kpi: '0 CCPs',
  },
  {
    id: 'traceability' as Module,
    label: 'Rückverfolgbarkeit',
    description: 'Chargen, Rohstoffe, Lieferanten — vorwärts & rückwärts',
    icon: GitBranch,
    status: 'In Entwicklung',
    statusColor: 'text-orange-600 bg-orange-50',
    kpi: '0 Chargen',
  },
  {
    id: 'deviations' as Module,
    label: 'Abweichungen',
    description: 'NC-Management, Korrekturmaßnahmen, Fristen',
    icon: AlertTriangle,
    status: 'In Entwicklung',
    statusColor: 'text-orange-600 bg-orange-50',
    kpi: '0 Offen',
  },
  {
    id: 'suppliers' as Module,
    label: 'Lieferanten',
    description: 'Bewertungen, Zertifikate, Audithistorie',
    icon: Truck,
    status: 'In Entwicklung',
    statusColor: 'text-orange-600 bg-orange-50',
    kpi: '0 Lieferanten',
  },
  {
    id: 'training' as Module,
    label: 'Schulungen',
    description: 'Mitarbeiterschulungen, Nachweise, Fälligkeiten',
    icon: GraduationCap,
    status: 'In Entwicklung',
    statusColor: 'text-orange-600 bg-orange-50',
    kpi: '0 Schulungen',
  },
];

const STATS = [
  { label: 'Audit-Readiness', value: '–', icon: TrendingUp, color: 'text-primary-600' },
  { label: 'Offene Maßnahmen', value: '0', icon: AlertCircle, color: 'text-red-500' },
  { label: 'Abgeschlossen', value: '0', icon: CheckCircle2, color: 'text-emerald-500' },
  { label: 'Fällig diese Woche', value: '0', icon: Clock, color: 'text-orange-500' },
];

export default function Dashboard({ onNavigate }: Props) {
  return (
    <div className="p-4 md:p-10 max-w-7xl mx-auto space-y-10">
      {/* Header */}
      <div className="pb-10 border-b border-surface-200">
        <div className="space-y-3">
          <p className="micro-label text-primary-600">Bereket GmbH — IFS Food v8</p>
          <h2 className="text-5xl md:text-7xl font-display font-black tracking-tight text-surface-900 uppercase">
            Dashboard
          </h2>
          <p className="text-surface-500 font-medium text-base max-w-2xl leading-relaxed italic font-serif opacity-80">
            Gesamtübersicht Ihres digitalen Qualitätsmanagementsystems.
          </p>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {STATS.map((stat) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white border border-surface-200 rounded-3xl p-6 subtle-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="micro-label">{stat.label}</span>
                <Icon size={18} className={stat.color} />
              </div>
              <p className={`text-3xl font-display font-black ${stat.color}`}>{stat.value}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Modules Grid */}
      <div>
        <p className="micro-label mb-6">Module</p>
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {MODULES.map((mod, i) => {
            const Icon = mod.icon;
            return (
              <motion.button
                key={mod.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => onNavigate(mod.id)}
                className="module-card text-left group hover-lift"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="w-12 h-12 bg-primary-50 rounded-2xl flex items-center justify-center group-hover:bg-primary-600 transition-colors">
                    <Icon size={20} className="text-primary-600 group-hover:text-white transition-colors" />
                  </div>
                  <span className={`micro-label px-3 py-1.5 rounded-full ${mod.statusColor}`}>
                    {mod.status}
                  </span>
                </div>
                <h3 className="font-display font-black text-xl text-surface-900 mb-2">{mod.label}</h3>
                <p className="text-surface-500 text-sm leading-relaxed font-medium">{mod.description}</p>
                <div className="mt-6 pt-4 border-t border-surface-100 flex items-center justify-between">
                  <span className="micro-label !text-primary-500">{mod.kpi}</span>
                  <span className="micro-label group-hover:text-primary-600 transition-colors">→ Öffnen</span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
