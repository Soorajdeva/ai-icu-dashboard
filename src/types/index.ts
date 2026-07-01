export type Status = "Normal" | "Warning" | "Critical";

export interface Vitals {
  heartRate: number; // bpm
  respiratoryRate: number; // breaths/min
  spO2: number; // %
  bloodPressureSys: number; // mmHg
  bloodPressureDia: number; // mmHg
  temperature: number; // Celsius
}

export interface VentilatorData {
  mode: string;
  fio2: number; // %
  peep: number; // cmH2O
  pip: number; // cmH2O
  targetTidalVolume: number; // mL
  tidalVolume: number; // mL
  minuteVentilation: number; // L/min
  respiratoryRate: number; // breaths/min
  ti: number; // seconds
  triggerType: "Flow" | "Pressure";
  triggerSensitivity: number; // L/min or cmH2O
  pipLimit: number; // cmH2O
  riseTime: number; // %
  compliance: number; // mL/cmH2O
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: "Male" | "Female" | "Other";
  bedNumber: string;
  admissionDate: string;
  diagnosis: string;
  status: Status;
  vitals: Vitals;
  ventilator: VentilatorData;
  alerts: Alert[];
}

export interface Alert {
  id: string;
  timestamp: string;
  message: string;
  severity: "Warning" | "Critical";
  acknowledged: boolean;
}

export interface TrendDataPoint {
  time: string;
  heartRate: number;
  spO2: number;
  respiratoryRate: number;
}
