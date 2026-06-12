import { ClipboardCheck, Plus } from 'lucide-react';

export default function Audits() {
  return (
    <div className="p-4 md:p-10 max-w-7xl mx-auto space-y-10">
      <div className="pb-10 border-b border-surface-200 flex items-end justify-between">
        <div className="space-y-3">
          <p className="micro-label text-primary-600">Modul 1</p>
          <h2 className="text-5xl md:text-7xl font-display font-black tracking-tight text-surface-900 uppercase">
            IFS Audits
          </h2>
          <p className="text-surface-500 font-medium text-base max-w-2xl leading-relaxed italic font-serif opacity-80">
            Jahresaudit-Vorbereitung, KO-Kriterien und Bewertungen nach IFS Food v8.
          </p>
        </div>
        <button className="bg-primary-600 text-white px-6 py-3 rounded-2xl micro-label hover:bg-black transition-all shadow-lg flex items-center gap-2">
          <Plus size={16} />
          NEUES AUDIT
        </button>
      </div>

      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="w-20 h-20 bg-primary-50 rounded-3xl flex items-center justify-center mb-6">
          <ClipboardCheck size={36} className="text-primary-600" />
        </div>
        <h3 className="font-display font-black text-2xl text-surface-900 mb-3">Noch keine Audits</h3>
        <p className="text-surface-400 font-medium text-sm max-w-sm leading-relaxed">
          Erstellen Sie Ihr erstes IFS Food v8 Audit und beginnen Sie mit der strukturierten Vorbereitung.
        </p>
        <button className="mt-8 bg-primary-600 text-white px-8 py-4 rounded-2xl micro-label hover:bg-black transition-all shadow-lg flex items-center gap-2">
          <Plus size={16} />
          AUDIT STARTEN
        </button>
      </div>
    </div>
  );
}
