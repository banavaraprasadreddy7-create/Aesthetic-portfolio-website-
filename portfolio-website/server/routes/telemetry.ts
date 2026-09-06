import { Router, type Request, type Response } from 'express';

export const telemetryRouter = Router();

// GET /api/telemetry - Returns current ESP32 microcontroller telemetry state
telemetryRouter.get('/', (_req: Request, res: Response) => {
  const distance = +(20 + Math.random() * 380).toFixed(1);
  const cpuTemp = +(38 + Math.random() * 8).toFixed(1);
  const freeSram = +(320 + Math.random() * 40).toFixed(0);
  const vccRail = +(3.28 + Math.random() * 0.04).toFixed(2);

  res.json({
    device: 'ESP32-S3 Dual-Core Xtensa LX7',
    firmware: 'ECE_FREERTOS_v2.4.1',
    status: 'SYSTEM_OK',
    clockSpeed: '240 MHz',
    metrics: {
      distanceCm: distance,
      cpuTemperatureC: cpuTemp,
      freeSramKB: `${freeSram} KB / 512 KB`,
      supplyVoltageV: `${vccRail} V`,
      pwmDutyCyclePercent: 75,
      ultrasonicFrequency: '40 kHz',
      activeGPIOs: ['GPIO5 (Trig)', 'GPIO18 (Echo)', 'GPIO21 (SDA)', 'GPIO22 (SCL)', 'GPIO25 (PWM)']
    },
    timestamp: new Date().toISOString()
  });
});
