/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { MedicationManager } from './components/MedicationManager';
import { LayoutDashboard, Pill, Settings } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from './lib/utils';
import { useTranslation } from './lib/i18n';

type Tab = 'dashboard' | 'meds';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 selection:bg-emerald-100 selection:text-emerald-900">
      <main className="max-w-md mx-auto min-h-screen bg-white shadow-2xl overflow-hidden relative pb-20">
        <div className="h-full overflow-y-auto p-6 scrollbar-hide">
          <AnimatePresence mode="wait">
            {activeTab === 'dashboard' ? (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.2 }}
              >
                <Dashboard />
              </motion.div>
            ) : (
              <motion.div
                key="meds"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
              >
                <MedicationManager />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom Navigation */}
        <nav className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-6 py-4 flex justify-around items-center z-40 backdrop-blur-lg bg-white/90">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={cn(
              "flex flex-col items-center gap-1 transition-colors relative",
              activeTab === 'dashboard' ? "text-emerald-600" : "text-gray-400 hover:text-gray-600"
            )}
          >
            <div className="relative">
              <LayoutDashboard className={cn("w-6 h-6 transition-transform", activeTab === 'dashboard' && "scale-110")} />
              {activeTab === 'dashboard' && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-emerald-600 rounded-full"
                />
              )}
            </div>
            <span className="text-[10px] font-medium tracking-wide uppercase">{t('today')}</span>
          </button>

          <button
            onClick={() => setActiveTab('meds')}
            className={cn(
              "flex flex-col items-center gap-1 transition-colors relative",
              activeTab === 'meds' ? "text-emerald-600" : "text-gray-400 hover:text-gray-600"
            )}
          >
            <div className="relative">
              <Pill className={cn("w-6 h-6 transition-transform", activeTab === 'meds' && "scale-110")} />
              {activeTab === 'meds' && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-emerald-600 rounded-full"
                />
              )}
            </div>
            <span className="text-[10px] font-medium tracking-wide uppercase">{t('my_meds')}</span>
          </button>
        </nav>
      </main>
    </div>
  );
}

