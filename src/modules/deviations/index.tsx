import { AlertTriangle, Hammer } from 'lucide-react';

function ComingSoon({ icon: Icon, title, description, features }: {
  icon: React.ElementType;
  title: string;
  description: string;
  features: string[];
}) {
  return (
    <div className="bg-white border border-surface-200 rounded-3xl p-10 md:p-16 max-w-2xl">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center">
          <Icon size={28} className="text-primary-600" />
        </div>
        <div className="w-10 h-10 bg-surface-100 rounded-2xl flex items-center justify-center">
          <Hammer size={18} className="text-surface-400" />
        </div>
      </div>
      <h3 className="font-display font-black text-3xl text-surface-900 mb-4">{title}</h3>
      <p className="text-surface-500 font-medium leading-relaxed mb-8">{description}</p>
      <div className="space-y-3">
        <p className="micro-label mb-4">Geplante Features</p>
        {features.map((f) => (
          <div key={f} className="flex items-start gap-3">
            <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-2 shrink-0" />
            <p className="text-sm text-surface-600 font-medium">{f}</p>
          </div>
        ))}
      </div>
      <div className="mt-10 pt-6 border-t border-surface-100">
        <span className="micro-label bg-orange-50 text-orange-600 px-4 py-2 rounded-full">In Entwicklung</span>
      </div>
    </div>
  );
}

export default function Deviations() {
  return (
    <div className="p-4 md:p-10 max-w-7xl mx-auto space-y-10">
      <div className="pb-10 border-b border-surface-200">
        <div className="space-y-3">
          <p className="micro-label text-primary-600">Modul 4</p>
          <h2 className="text-5xl md:text-7xl font-display font-black tracking-tight text-surface-900 uppercase">
            Abweichungen
          </h2>
          <p className="text-surface-500 font-medium text-base max-w-2xl leading-relaxed italic font-serif opacity-80">
            Nichtkonformitäten erfassen, bewerten und Korrekturmaßnahmen verfolgen.
          </p>
        </div>
      </div>

      <ComingSoon
        icon={AlertTriangle}
        title="Abweichungsmodul"
        description="Strukturiertes NC-Management: Von der Feststellung bis zur verifizierten Korrekturmaßnahme."
        features={[
          'Abweichung erfassen mit Foto-Upload',
          'IFS-Bewertung (A/B/C/D/Major/KO) — KI-Unterstützung',
          'Verantwortliche & Fristen definieren',
          'Status-Tracking bis Abschluss',
          'Trendanalyse & Häufigkeitsauswertung',
        ]}
      />
    </div>
  );
}
