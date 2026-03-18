import { useState, FormEvent } from 'react';
import { MEDICATIONS_DB } from '../lib/medications';
import { useTranslation } from '../lib/i18n';
import { X, Search, Plus } from 'lucide-react';
import { motion } from 'framer-motion';

interface AddMedicationProps {
  onClose: () => void;
  onAdd: (med: { name: string; dosage: string; frequency: string; time: string }) => void;
}

export function AddMedication({ onClose, onAdd }: AddMedicationProps) {
  const { t, language } = useTranslation();
  const [search, setSearch] = useState('');
  const [selectedName, setSelectedName] = useState('');
  const [dosage, setDosage] = useState('');
  const [frequency, setFrequency] = useState('Daily');
  const [time, setTime] = useState('08:00');
  const [step, setStep] = useState<'search' | 'details'>('search');

  const medicationList = MEDICATIONS_DB[language] || MEDICATIONS_DB['en'];

  const filteredMeds = medicationList.filter(m => 
    m.toLowerCase().includes(search.toLowerCase())
  );

  const handleSelect = (name: string) => {
    setSelectedName(name);
    setStep('details');
  };

  const handleCustomAdd = () => {
    if (search.trim()) {
      setSelectedName(search.trim());
      setStep('details');
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onAdd({ name: selectedName, dosage, frequency, time });
    onClose();
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
    >
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
          <h2 className="font-semibold text-lg text-gray-900">
            {step === 'search' ? t('add_medication') : t('medication_details')}
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="p-4 overflow-y-auto flex-1">
          {step === 'search' ? (
            <div className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder={t('search_placeholder')}
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                  autoFocus
                />
              </div>

              <div className="space-y-2 max-h-60 overflow-y-auto">
                {filteredMeds.map((med) => (
                  <button
                    key={med}
                    onClick={() => handleSelect(med)}
                    className="w-full text-left px-4 py-3 rounded-xl hover:bg-emerald-50 text-gray-700 hover:text-emerald-700 transition-colors flex items-center justify-between group"
                  >
                    <span>{med}</span>
                    <Plus className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                ))}
                
                {search && !filteredMeds.includes(search) && (
                  <button
                    onClick={handleCustomAdd}
                    className="w-full text-left px-4 py-3 rounded-xl bg-emerald-50 text-emerald-700 font-medium flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    {t('add_custom', { name: search })}
                  </button>
                )}
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t('medication_name')}</label>
                <input
                  type="text"
                  value={selectedName}
                  disabled
                  className="w-full px-4 py-3 bg-gray-100 border border-gray-200 rounded-xl text-gray-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t('dosage')}</label>
                <input
                  type="text"
                  placeholder={t('dosage_placeholder')}
                  value={dosage}
                  onChange={(e) => setDosage(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('frequency')}</label>
                  <select
                    value={frequency}
                    onChange={(e) => setFrequency(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 appearance-none"
                  >
                    <option value="Daily">{t('freq_daily')}</option>
                    <option value="Twice Daily">{t('freq_twice_daily')}</option>
                    <option value="Weekly">{t('freq_weekly')}</option>
                    <option value="As Needed">{t('freq_as_needed')}</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('time')}</label>
                  <input
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="pt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep('search')}
                  className="flex-1 px-4 py-3 border border-gray-200 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors"
                >
                  {t('back')}
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-3 bg-emerald-600 text-white rounded-xl font-medium hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-200"
                >
                  {t('save')}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </motion.div>
  );
}
