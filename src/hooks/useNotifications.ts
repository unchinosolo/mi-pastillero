import { useState, useEffect, useRef } from 'react';
import { useMedicationStore } from '../lib/store';
import { useTranslation } from '../lib/i18n';

export function useNotifications() {
  const { medications } = useMedicationStore();
  const { t } = useTranslation();
  const [permission, setPermission] = useState<NotificationPermission>('default');
  const lastCheckRef = useRef<number>(Date.now());

  useEffect(() => {
    if ('Notification' in window) {
      setPermission(Notification.permission);
    }
  }, []);

  const requestPermission = async () => {
    if (!('Notification' in window)) return;
    const result = await Notification.requestPermission();
    setPermission(result);
  };

  useEffect(() => {
    if (permission !== 'granted') return;

    const checkInterval = setInterval(() => {
      const now = new Date();
      const currentTime = now.toLocaleTimeString('en-US', { 
        hour12: false, 
        hour: '2-digit', 
        minute: '2-digit' 
      });

      // Avoid double firing within the same minute
      if (Date.now() - lastCheckRef.current < 50000) return;
      lastCheckRef.current = Date.now();

      medications.forEach(med => {
        if (med.time === currentTime) {
          new Notification(t('app_name'), {
            body: t('medication_time', { medication: med.name }),
            icon: '/vite.svg', // Fallback icon
            tag: `med-${med.id}-${currentTime}` // Prevent duplicate notifications
          });
        }
      });
    }, 10000); // Check every 10 seconds

    return () => clearInterval(checkInterval);
  }, [medications, permission, t]);

  return { permission, requestPermission };
}
