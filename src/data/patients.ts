import { Patient, TrendDataPoint } from "../types";

export const patients: Patient[] = [
  {
    id: "p-001",
    name: "Arul Kumar",
    age: 54,
    gender: "Male",
    bedNumber: "ICU-A1",
    admissionDate: "2026-06-25",
    diagnosis: "Acute Respiratory Distress Syndrome",
    status: "Critical",
    vitals: {
      heartRate: 115,
      respiratoryRate: 28,
      spO2: 88,
      bloodPressureSys: 90,
      bloodPressureDia: 60,
      temperature: 38.5,
    },
    ventilator: {
      mode: "PRVC",
      fio2: 60,
      peep: 12,
      pip: 32,
      targetTidalVolume: 420,
      tidalVolume: 410,
      minuteVentilation: 11.7,
      respiratoryRate: 28,
      ti: 1.2,
      triggerType: "Flow",
      triggerSensitivity: 2.0,
      pipLimit: 35,
      riseTime: 50,
      compliance: 25,
    },
    alerts: [
      {
        id: "a-001",
        timestamp: "2026-06-29T10:15:00Z",
        message: "SpO2 dropped below 90%",
        severity: "Critical",
        acknowledged: false,
      },
      {
        id: "a-002",
        timestamp: "2026-06-29T09:30:00Z",
        message: "High Peak Inspiration Pressure",
        severity: "Warning",
        acknowledged: true,
      },
    ],
  },
  {
    id: "p-002",
    name: "Lakshmi Priya",
    age: 62,
    gender: "Female",
    bedNumber: "ICU-A2",
    admissionDate: "2026-06-27",
    diagnosis: "Post-operative CABG",
    status: "Normal",
    vitals: {
      heartRate: 78,
      respiratoryRate: 16,
      spO2: 98,
      bloodPressureSys: 120,
      bloodPressureDia: 80,
      temperature: 37.1,
    },
    ventilator: {
      mode: "SIMV",
      fio2: 40,
      peep: 5,
      pip: 20,
      targetTidalVolume: 450,
      tidalVolume: 450,
      minuteVentilation: 7.2,
      respiratoryRate: 16,
      ti: 1.0,
      triggerType: "Pressure",
      triggerSensitivity: -2.0,
      pipLimit: 30,
      riseTime: 25,
      compliance: 45,
    },
    alerts: [],
  },
  {
    id: "p-003",
    name: "Karthik Raja",
    age: 45,
    gender: "Male",
    bedNumber: "ICU-A3",
    admissionDate: "2026-06-28",
    diagnosis: "Severe Pneumonia",
    status: "Warning",
    vitals: {
      heartRate: 105,
      respiratoryRate: 24,
      spO2: 93,
      bloodPressureSys: 110,
      bloodPressureDia: 70,
      temperature: 38.0,
    },
    ventilator: {
      mode: "P-ACV",
      fio2: 50,
      peep: 8,
      pip: 25,
      targetTidalVolume: 480,
      tidalVolume: 460,
      minuteVentilation: 11.5,
      respiratoryRate: 24,
      ti: 1.1,
      triggerType: "Flow",
      triggerSensitivity: 3.0,
      pipLimit: 35,
      riseTime: 50,
      compliance: 35,
    },
    alerts: [
      {
        id: "a-003",
        timestamp: "2026-06-29T14:20:00Z",
        message: "Tachycardia detected",
        severity: "Warning",
        acknowledged: false,
      },
    ],
  },
  {
    id: "p-004",
    name: "Sowmya Natarajan",
    age: 38,
    gender: "Female",
    bedNumber: "ICU-B1",
    admissionDate: "2026-06-26",
    diagnosis: "Sepsis",
    status: "Warning",
    vitals: {
      heartRate: 110,
      respiratoryRate: 22,
      spO2: 95,
      bloodPressureSys: 100,
      bloodPressureDia: 65,
      temperature: 39.2,
    },
    ventilator: {
      mode: "CPAP/PSV",
      fio2: 35,
      peep: 5,
      pip: 15,
      targetTidalVolume: 400,
      tidalVolume: 400,
      minuteVentilation: 8.8,
      respiratoryRate: 22,
      ti: 1.0,
      triggerType: "Flow",
      triggerSensitivity: 2.0,
      pipLimit: 30,
      riseTime: 50,
      compliance: 40,
    },
    alerts: [
      {
        id: "a-004",
        timestamp: "2026-06-29T11:00:00Z",
        message: "Fever spike",
        severity: "Warning",
        acknowledged: true,
      },
    ],
  },
  {
    id: "p-005",
    name: "Muruganandam",
    age: 71,
    gender: "Male",
    bedNumber: "ICU-B2",
    admissionDate: "2026-06-20",
    diagnosis: "COPD Exacerbation",
    status: "Normal",
    vitals: {
      heartRate: 85,
      respiratoryRate: 18,
      spO2: 94,
      bloodPressureSys: 135,
      bloodPressureDia: 85,
      temperature: 36.8,
    },
    ventilator: {
      mode: "BIPAP",
      fio2: 30,
      peep: 6,
      pip: 18,
      targetTidalVolume: 430,
      tidalVolume: 430,
      minuteVentilation: 7.7,
      respiratoryRate: 18,
      ti: 0.9,
      triggerType: "Pressure",
      triggerSensitivity: -1.5,
      pipLimit: 30,
      riseTime: 50,
      compliance: 55,
    },
    alerts: [],
  },
  {
    id: "p-006",
    name: "Deepa Venkat",
    age: 29,
    gender: "Female",
    bedNumber: "ICU-C1",
    admissionDate: "2026-06-29",
    diagnosis: "Traumatic Brain Injury",
    status: "Critical",
    vitals: {
      heartRate: 60,
      respiratoryRate: 14,
      spO2: 99,
      bloodPressureSys: 160,
      bloodPressureDia: 90,
      temperature: 37.0,
    },
    ventilator: {
      mode: "PRVC",
      fio2: 40,
      peep: 5,
      pip: 22,
      targetTidalVolume: 350,
      tidalVolume: 350,
      minuteVentilation: 4.9,
      respiratoryRate: 14,
      ti: 1.0,
      triggerType: "Flow",
      triggerSensitivity: 2.0,
      pipLimit: 35,
      riseTime: 50,
      compliance: 40,
    },
    alerts: [
      {
        id: "a-005",
        timestamp: "2026-06-29T15:45:00Z",
        message: "Hypertension (Cushing's reflex possible)",
        severity: "Critical",
        acknowledged: false,
      },
    ],
  },
  {
    id: "p-007",
    name: "Ramesh Kannan",
    age: 58,
    gender: "Male",
    bedNumber: "ICU-C2",
    admissionDate: "2026-06-24",
    diagnosis: "Myocardial Infarction",
    status: "Normal",
    vitals: {
      heartRate: 72,
      respiratoryRate: 16,
      spO2: 98,
      bloodPressureSys: 118,
      bloodPressureDia: 76,
      temperature: 36.9,
    },
    ventilator: {
      mode: "CPAP/PSV",
      fio2: 30,
      peep: 5,
      pip: 12,
      targetTidalVolume: 460,
      tidalVolume: 460,
      minuteVentilation: 7.3,
      respiratoryRate: 16,
      ti: 1.0,
      triggerType: "Flow",
      triggerSensitivity: 2.0,
      pipLimit: 30,
      riseTime: 50,
      compliance: 50,
    },
    alerts: [],
  },
  {
    id: "p-008",
    name: "Vithya Ramakrishnan",
    age: 49,
    gender: "Female",
    bedNumber: "ICU-D1",
    admissionDate: "2026-06-28",
    diagnosis: "Status Asthmaticus",
    status: "Warning",
    vitals: {
      heartRate: 98,
      respiratoryRate: 26,
      spO2: 92,
      bloodPressureSys: 125,
      bloodPressureDia: 82,
      temperature: 37.4,
    },
    ventilator: {
      mode: "SIMV",
      fio2: 45,
      peep: 5,
      pip: 28,
      targetTidalVolume: 380,
      tidalVolume: 350,
      minuteVentilation: 9.8,
      respiratoryRate: 26,
      ti: 0.8,
      triggerType: "Flow",
      triggerSensitivity: 1.0,
      pipLimit: 40,
      riseTime: 20,
      compliance: 20,
    },
    alerts: [
      {
        id: "a-006",
        timestamp: "2026-06-29T13:10:00Z",
        message: "Increased airway resistance",
        severity: "Warning",
        acknowledged: true,
      },
    ],
  },
  {
    id: "p-009",
    name: "Balaji Srinivasan",
    age: 65,
    gender: "Male",
    bedNumber: "ICU-D2",
    admissionDate: "2026-06-27",
    diagnosis: "Acute Kidney Injury",
    status: "Normal",
    vitals: {
      heartRate: 82,
      respiratoryRate: 18,
      spO2: 96,
      bloodPressureSys: 140,
      bloodPressureDia: 85,
      temperature: 37.2,
    },
    ventilator: {
      mode: "CPAP",
      fio2: 30,
      peep: 5,
      pip: 14,
      targetTidalVolume: 420,
      tidalVolume: 420,
      minuteVentilation: 7.5,
      respiratoryRate: 18,
      ti: 1.0,
      triggerType: "Flow",
      triggerSensitivity: 2.0,
      pipLimit: 30,
      riseTime: 50,
      compliance: 45,
    },
    alerts: [],
  },
  {
    id: "p-010",
    name: "Divya Selvam",
    age: 33,
    gender: "Female",
    bedNumber: "ICU-E1",
    admissionDate: "2026-06-29",
    diagnosis: "Pulmonary Embolism",
    status: "Critical",
    vitals: {
      heartRate: 125,
      respiratoryRate: 30,
      spO2: 85,
      bloodPressureSys: 85,
      bloodPressureDia: 55,
      temperature: 37.5,
    },
    ventilator: {
      mode: "P-ACV",
      fio2: 80,
      peep: 10,
      pip: 30,
      targetTidalVolume: 400,
      tidalVolume: 390,
      minuteVentilation: 12.0,
      respiratoryRate: 30,
      ti: 1.0,
      triggerType: "Flow",
      triggerSensitivity: 2.0,
      pipLimit: 35,
      riseTime: 50,
      compliance: 30,
    },
    alerts: [
      {
        id: "a-007",
        timestamp: "2026-06-29T16:00:00Z",
        message: "Severe Hypoxemia",
        severity: "Critical",
        acknowledged: false,
      },
      {
        id: "a-008",
        timestamp: "2026-06-29T15:55:00Z",
        message: "Hypotension",
        severity: "Critical",
        acknowledged: false,
      },
    ],
  },
];

// Generate mock trend data for the last 24 hours
export const generateTrendData = (): TrendDataPoint[] => {
  const data: TrendDataPoint[] = [];
  const now = new Date();
  
  for (let i = 24; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 60 * 60 * 1000);
    const hourStr = time.getHours().toString().padStart(2, '0') + ':00';
    
    data.push({
      time: hourStr,
      heartRate: 70 + Math.random() * 30,
      spO2: 90 + Math.random() * 10,
      respiratoryRate: 12 + Math.random() * 10,
    });
  }
  
  return data;
};

// Generate mock waveform data for 10 seconds
export const generateWaveformData = () => {
  const data = [];
  // 100 points for 10 seconds (10 Hz)
  for (let i = 0; i < 100; i++) {
    const t = i / 10;
    
    // Simulate breathing cycle (approx 4 seconds per breath -> 0.25 Hz)
    const breathCycle = Math.sin(t * Math.PI * 0.5);
    
    // Pressure waveform (square-ish during inspiration, exponential decay during exp)
    let pressure = 5; // PEEP
    if (breathCycle > 0) {
      pressure = 20 + 2 * Math.sin(t * Math.PI * 5); // PIP with some noise
    } else {
      pressure = 5 + 15 * Math.exp(breathCycle * 5); 
    }
    
    // Flow waveform
    let flow = 0;
    if (breathCycle > 0) {
      flow = 60 * Math.cos(t * Math.PI * 0.25); // Inspiration flow
    } else {
      flow = -40 * Math.exp(breathCycle * 2); // Expiration flow
    }
    
    // Volume waveform (integral of flow)
    let volume = 0;
    if (breathCycle > 0) {
      volume = 500 * Math.sin(t * Math.PI * 0.25);
    }
    
    data.push({
      time: t.toFixed(1),
      pressure: Math.max(0, pressure + (Math.random() * 2 - 1)),
      flow: flow + (Math.random() * 4 - 2),
      volume: Math.max(0, volume + (Math.random() * 10 - 5))
    });
  }
  return data;
};
