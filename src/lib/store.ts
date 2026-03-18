import { useState, useEffect } from 'react';

export interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string; // e.g., "Daily", "Twice Daily"
  time: string; // e.g., "08:00"
}

export interface DailyLog {
  [date: string]: {
    [medId: string]: boolean; // true if taken
  };
}

export function useMedicationStore() {
  const [medications, setMedications] = useState<Medication[]>(() => {
    const saved = localStorage.getItem('pilltracker_meds');
    return saved ? JSON.parse(saved) : [];
  });

  const [logs, setLogs] = useState<DailyLog>(() => {
    const saved = localStorage.getItem('pilltracker_logs');
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    localStorage.setItem('pilltracker_meds', JSON.stringify(medications));
  }, [medications]);

  useEffect(() => {
    localStorage.setItem('pilltracker_logs', JSON.stringify(logs));
  }, [logs]);

  const addMedication = (med: Omit<Medication, 'id'>) => {
    const newMed = { ...med, id: crypto.randomUUID() };
    setMedications(prev => [...prev, newMed]);
  };

  const removeMedication = (id: string) => {
    setMedications(prev => prev.filter(m => m.id !== id));
  };

  const toggleTaken = (date: string, medId: string) => {
    setLogs(prev => {
      const dayLog = prev[date] || {};
      const isTaken = dayLog[medId];
      return {
        ...prev,
        [date]: {
          ...dayLog,
          [medId]: !isTaken
        }
      };
    });
  };

  const isTaken = (date: string, medId: string) => {
    return logs[date]?.[medId] || false;
  };

  return {
    medications,
    addMedication,
    removeMedication,
    toggleTaken,
    isTaken
  };
}
