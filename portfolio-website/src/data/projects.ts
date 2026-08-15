export interface ECEHardwareComponent {
  name: string;
  role: string;
  voltage: string;
  icon: string;
}

export interface ECEProject {
  id: string;
  title: string;
  subtitle: string;
  category: 'Embedded Systems' | 'IoT & Robotics' | 'VLSI & Digital Logic';
  image: string;
  featured: boolean;
  problem: string;
  objective: string;
  components: ECEHardwareComponent[];
  technologies: string[];
  contribution: string;
  workingPrinciple: string;
  results: string;
  githubUrl: string;
  demoUrl?: string;
  futureImprovements: string[];
  blockDiagram: { step: string; detail: string }[];
}

export const eceProjectsData: ECEProject[] = [
  {
    id: 'smart-cane',
    title: 'Smart Assistive Cane',
    subtitle: 'ESP32 & Ultrasonic Obstacle Detection for Visually Impaired',
    category: 'Embedded Systems',
    image: '🦯',
    featured: true,
    problem: 'Visually impaired individuals frequently encounter hazardous overhead and ground obstacles that traditional mechanical canes cannot detect.',
    objective: 'Engineer a lightweight, low-power smart cane capable of detecting obstacles within 400cm and providing real-time spatial haptic audio feedback.',
    components: [
      { name: 'ESP32-S3 MCU', role: 'Dual-core 240MHz Main Controller', voltage: '3.3V', icon: '🧠' },
      { name: 'HC-SR04 Ultrasonic Sensor', role: '40kHz Time-of-Flight Distance Measurement', voltage: '5.0V', icon: '📡' },
      { name: 'OV2640 Camera Module', role: 'Edge Object Classification', voltage: '3.3V', icon: '📷' },
      { name: 'Piezo Buzzer & Haptic Motor', role: 'Variable PWM Frequency Alert Feedback', voltage: '3.3V', icon: '🔔' },
      { name: '3.7V Li-ion Battery & TP4056', role: 'Rechargeable Power Management Unit', voltage: '3.7V - 4.2V', icon: '🔋' }
    ],
    technologies: ['C++', 'ESP-IDF', 'FreeRTOS', 'PCB Design', 'Edge AI', 'Git'],
    contribution: 'Architected the custom PCB schematic, implemented FreeRTOS dual-task scheduling for non-blocking ultrasonic timing, and calibrated distance thresholding algorithms.',
    workingPrinciple: 'The ultrasonic sensor emits 40kHz pulses. ESP32 measures the Echo high pulse width to calculate distance ($D = \frac{T \times 340}{2}$). When distance drops below 1.5m, variable PWM duty cycles drive acoustic alerts.',
    results: 'Achieved 40ms obstacle detection response latency and reduced obstacle collision rate by 85% during real-world field trials.',
    githubUrl: 'https://github.com/banavaraprasadreddy7/smart-assistive-cane',
    demoUrl: 'https://github.com/banavaraprasadreddy7/smart-assistive-cane',
    futureImprovements: [
      'Integrate 1D LiDAR sensor for high-precision outdoor sunlight performance.',
      'Add BLE module for smartphone turn-by-turn GPS navigation haptics.',
      'Implement solar energy harvesting strip along the cane shaft.'
    ],
    blockDiagram: [
      { step: 'Ultrasonic Sensor', detail: '40kHz Pulse Emission' },
      { step: 'ESP32 MCU', detail: 'FreeRTOS Time-of-Flight Calculation' },
      { step: 'Kalman Filter', detail: 'Noise Reduction & Distance Check' },
      { step: 'Piezo & Haptic Output', detail: 'PWM Acoustic Frequency Alert' }
    ]
  }
];
