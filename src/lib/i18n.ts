import { useState, useEffect } from 'react';

type Language = 'en' | 'es';

const translations = {
  en: {
    app_name: 'PillTracker',
    daily_tracker: 'Daily Tracker',
    my_meds: 'My Meds',
    add_medication: 'Add Medication',
    medication_details: 'Medication Details',
    search_placeholder: 'Search medication name...',
    add_custom: 'Add "{name}"',
    medication_name: 'Medication Name',
    dosage: 'Dosage (optional)',
    dosage_placeholder: 'e.g., 500mg',
    frequency: 'Frequency',
    time: 'Time',
    back: 'Back',
    save: 'Save Medication',
    today: 'Today',
    daily_progress: 'Daily Progress',
    no_meds_today: 'No medications added yet.',
    go_to_add: 'Go to "My Meds" to add one.',
    no_meds_yet: 'No medications yet',
    add_first_med: 'Add your first medication',
    start_tracking: 'Add your daily medications to start tracking your intake.',
    delete_med: 'Delete medication',
    freq_daily: 'Daily',
    freq_twice_daily: 'Twice Daily',
    freq_weekly: 'Weekly',
    freq_as_needed: 'As Needed',
    enable_notifications: 'Enable Reminders',
    notifications_enabled: 'Reminders Enabled',
    notifications_desc: 'Get notified when it\'s time to take your pills.',
    permission_denied: 'Notifications blocked',
    medication_time: 'It\'s time to take {medication}',
    take_now: 'Take now',
  },
  es: {
    app_name: 'ControlPastillas',
    daily_tracker: 'Control Diario',
    my_meds: 'Mis Meds',
    add_medication: 'Agregar Medicamento',
    medication_details: 'Detalles del Medicamento',
    search_placeholder: 'Buscar nombre del medicamento...',
    add_custom: 'Agregar "{name}"',
    medication_name: 'Nombre del Medicamento',
    dosage: 'Dosis (opcional)',
    dosage_placeholder: 'ej. 500mg',
    frequency: 'Frecuencia',
    time: 'Hora',
    back: 'Volver',
    save: 'Guardar',
    today: 'Hoy',
    daily_progress: 'Progreso Diario',
    no_meds_today: 'No hay medicamentos agregados.',
    go_to_add: 'Ve a "Mis Meds" para agregar uno.',
    no_meds_yet: 'Aún no hay medicamentos',
    add_first_med: 'Agrega tu primer medicamento',
    start_tracking: 'Agrega tus medicamentos diarios para comenzar el seguimiento.',
    delete_med: 'Eliminar medicamento',
    freq_daily: 'Diario',
    freq_twice_daily: 'Dos veces al día',
    freq_weekly: 'Semanalmente',
    freq_as_needed: 'Según sea necesario',
    enable_notifications: 'Activar Recordatorios',
    notifications_enabled: 'Recordatorios Activos',
    notifications_desc: 'Recibe notificaciones cuando sea hora de tomar tus pastillas.',
    permission_denied: 'Notificaciones bloqueadas',
    medication_time: 'Es hora de tomar {medication}',
    take_now: 'Tomar ahora',
  }
};

export function useTranslation() {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    // Simple detection logic
    const browserLang = navigator.language.split('-')[0];
    if (browserLang === 'es') {
      setLanguage('es');
    } else {
      setLanguage('en');
    }
  }, []);

  const t = (key: keyof typeof translations['en'], params?: Record<string, string>) => {
    let text = translations[language][key] || translations['en'][key] || key;
    if (params) {
      Object.entries(params).forEach(([k, v]) => {
        text = text.replace(`{${k}}`, v);
      });
    }
    return text;
  };

  return { t, language, setLanguage };
}
