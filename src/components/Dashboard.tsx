import { useMedicationStore } from '../lib/store';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { Check, Circle, Pill, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';
import { useTranslation } from '../lib/i18n';

export function Dashboard() {
  const { medications, isTaken, toggleTaken } = useMedicationStore();
  const { t, language } = useTranslation();
  const today = format(new Date(), 'yyyy-MM-dd');
  
  const sortedMeds = [...medications].sort((a, b) => a.time.localeCompare(b.time));
  
  const takenCount = sortedMeds.filter(m => isTaken(today, m.id)).length;
  const totalCount = sortedMeds.length;
  const progress = totalCount === 0 ? 0 : (takenCount / totalCount) * 100;

  return (
    <div className="space-y-6 pb-24">
      <header className="flex justify-between items-end">
        <div>
          <p className="text-gray-500 font-medium text-sm uppercase tracking-wider mb-1">
            {format(new Date(), 'EEEE, MMMM do', { locale: language === 'es' ? es : undefined })}
          </p>
          <h1 className="text-3xl font-bold text-gray-900">{t('daily_tracker')}</h1>
        </div>
        <div className="text-right">
          <div className="text-3xl font-light text-emerald-600">
            {takenCount}<span className="text-gray-300 text-xl">/{totalCount}</span>
          </div>
        </div>
      </header>

      {/* Progress Card */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-600">{t('daily_progress')}</span>
          <span className="text-sm font-bold text-emerald-600">{Math.round(progress)}%</span>
        </div>
        <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="h-full bg-emerald-500 rounded-full"
          />
        </div>
      </div>

      {/* Medication List */}
      <div className="space-y-3">
        {sortedMeds.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
            <Pill className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 font-medium">{t('no_meds_today')}</p>
            <p className="text-sm text-gray-400 mt-1">{t('go_to_add')}</p>
          </div>
        ) : (
          sortedMeds.map((med) => {
            const taken = isTaken(today, med.id);
            return (
              <motion.div
                key={med.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  "group relative overflow-hidden bg-white rounded-2xl p-4 shadow-sm border transition-all duration-200",
                  taken ? "border-emerald-100 bg-emerald-50/30" : "border-gray-100 hover:border-emerald-200 hover:shadow-md"
                )}
              >
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => toggleTaken(today, med.id)}
                    className={cn(
                      "flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300",
                      taken 
                        ? "bg-emerald-500 text-white shadow-lg shadow-emerald-200 scale-105" 
                        : "bg-gray-100 text-gray-300 hover:bg-emerald-100 hover:text-emerald-400"
                    )}
                  >
                    {taken ? <Check className="w-6 h-6" /> : <Circle className="w-6 h-6" />}
                  </button>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className={cn(
                      "font-semibold text-lg truncate transition-colors",
                      taken ? "text-emerald-900 line-through decoration-emerald-500/30" : "text-gray-900"
                    )}>
                      {med.name}
                    </h3>
                    <div className="flex items-center gap-3 text-sm text-gray-500 mt-0.5">
                      {med.dosage && (
                        <span className="bg-gray-100 px-2 py-0.5 rounded-md text-xs font-medium text-gray-600">
                          {med.dosage}
                        </span>
                      )}
                      <div className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {med.time}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })
        )}
      </div>
    </div>
  );
}
