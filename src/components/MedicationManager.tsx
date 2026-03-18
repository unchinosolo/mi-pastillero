import { useState } from 'react';
import { useMedicationStore } from '../lib/store';
import { Trash2, Plus, Pill, Clock, Calendar, Bell, BellOff } from 'lucide-react';
import { AddMedication } from './AddMedication';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from '../lib/i18n';
import { useNotifications } from '../hooks/useNotifications';
import { cn } from '../lib/utils';

export function MedicationManager() {
  const { medications, addMedication, removeMedication } = useMedicationStore();
  const [isAdding, setIsAdding] = useState(false);
  const { t } = useTranslation();
  const { permission, requestPermission } = useNotifications();

  return (
    <div className="space-y-6 pb-24">
      <header className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">{t('my_meds')}</h1>
        <button
          onClick={() => setIsAdding(true)}
          className="bg-emerald-600 text-white p-3 rounded-full shadow-lg shadow-emerald-200 hover:bg-emerald-700 transition-all active:scale-95"
        >
          <Plus className="w-6 h-6" />
        </button>
      </header>

      {/* Notification Permission Card */}
      <div className={cn(
        "rounded-2xl p-4 flex items-center justify-between transition-colors",
        permission === 'granted' ? "bg-emerald-50 text-emerald-900" : "bg-blue-50 text-blue-900"
      )}>
        <div className="flex items-center gap-3">
          <div className={cn(
            "p-2 rounded-full",
            permission === 'granted' ? "bg-emerald-100 text-emerald-600" : "bg-blue-100 text-blue-600"
          )}>
            {permission === 'granted' ? <Bell className="w-5 h-5" /> : <BellOff className="w-5 h-5" />}
          </div>
          <div>
            <h3 className="font-semibold text-sm">
              {permission === 'granted' ? t('notifications_enabled') : t('enable_notifications')}
            </h3>
            <p className="text-xs opacity-80">{t('notifications_desc')}</p>
          </div>
        </div>
        {permission !== 'granted' && (
          <button
            onClick={requestPermission}
            className="px-3 py-1.5 bg-blue-600 text-white text-xs font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            Enable
          </button>
        )}
      </div>

      <div className="grid gap-4">
        <AnimatePresence mode="popLayout">
          {medications.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12 bg-white rounded-2xl border border-dashed border-gray-200"
            >
              <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Pill className="w-8 h-8 text-emerald-500" />
              </div>
              <h3 className="text-lg font-medium text-gray-900">{t('no_meds_yet')}</h3>
              <p className="text-gray-500 mt-1 mb-6 max-w-xs mx-auto">
                {t('start_tracking')}
              </p>
              <button
                onClick={() => setIsAdding(true)}
                className="text-emerald-600 font-medium hover:text-emerald-700 hover:underline"
              >
                {t('add_first_med')}
              </button>
            </motion.div>
          ) : (
            medications.map((med) => (
              <motion.div
                key={med.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex justify-between items-start group"
              >
                <div>
                  <h3 className="font-bold text-lg text-gray-900">{med.name}</h3>
                  <div className="flex flex-wrap gap-3 mt-2">
                    {med.dosage && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 text-xs font-medium">
                        <Pill className="w-3.5 h-3.5" />
                        {med.dosage}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-purple-50 text-purple-700 text-xs font-medium">
                      <Clock className="w-3.5 h-3.5" />
                      {med.time}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-orange-50 text-orange-700 text-xs font-medium">
                      <Calendar className="w-3.5 h-3.5" />
                      {med.frequency}
                    </span>
                  </div>
                </div>
                
                <button
                  onClick={() => removeMedication(med.id)}
                  className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                  aria-label={t('delete_med')}
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {isAdding && (
          <AddMedication
            onClose={() => setIsAdding(false)}
            onAdd={addMedication}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
