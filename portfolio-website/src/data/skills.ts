import type { Skill } from '../types';

export const skillsData: Skill[] = [
  // Embedded Systems
  {
    id: 'c',
    name: 'C',
    category: 'Embedded Systems',
    icon: '🔤',
    proficiency: 92,
    gradient: 'from-blue-500 to-indigo-600',
    description: 'Low-level bare-metal firmware, memory management, & register manipulation'
  },
  {
    id: 'cpp',
    name: 'C++',
    category: 'Embedded Systems',
    icon: '⚡',
    proficiency: 90,
    gradient: 'from-blue-400 to-blue-600',
    description: 'Object-oriented embedded C++ & hardware abstraction layers'
  },
  {
    id: 'arduino',
    name: 'Arduino',
    category: 'Embedded Systems',
    icon: '♾️',
    proficiency: 95,
    gradient: 'from-teal-400 to-emerald-600',
    description: 'Rapid hardware prototyping & sensor bus integration'
  },
  {
    id: 'esp32',
    name: 'ESP32',
    category: 'Embedded Systems',
    icon: '🧠',
    proficiency: 94,
    gradient: 'from-orange-400 to-amber-600',
    description: 'Dual-core Xtensa 240MHz, ESP-IDF, FreeRTOS & Wi-Fi/BLE stacks'
  },
  {
    id: 'mcu',
    name: 'Microcontrollers',
    category: 'Embedded Systems',
    icon: '💻',
    proficiency: 90,
    gradient: 'from-purple-400 to-purple-600',
    description: 'STM32, AVR, PIC architecture, interrupts, DMA & timer counters'
  },
  {
    id: 'sensors',
    name: 'Sensors',
    category: 'Embedded Systems',
    icon: '📡',
    proficiency: 92,
    gradient: 'from-cyan-400 to-blue-500',
    description: 'Ultrasonic, IMU, I2C/SPI environmental sensor interfacing'
  },

  // Electronics
  {
    id: 'digital-elec',
    name: 'Digital Electronics',
    category: 'Electronics',
    icon: '🔢',
    proficiency: 90,
    gradient: 'from-green-400 to-emerald-600',
    description: 'Logic gates, flip-flops, multiplexers & sequential state machines'
  },
  {
    id: 'circuit-analysis',
    name: 'Circuit Analysis',
    category: 'Electronics',
    icon: '🔌',
    proficiency: 88,
    gradient: 'from-yellow-400 to-amber-600',
    description: "Kirchhoff's laws, nodal analysis, AC/DC filter networks & op-amps"
  },
  {
    id: 'pcb-design',
    name: 'PCB Design',
    category: 'Electronics',
    icon: '🗺️',
    proficiency: 92,
    gradient: 'from-orange-400 to-red-500',
    description: 'Multi-layer KiCad/EasyEDA layout, trace impedance & ground planes'
  },
  {
    id: 'embedded-hw',
    name: 'Embedded Hardware',
    category: 'Electronics',
    icon: '⚙️',
    proficiency: 90,
    gradient: 'from-blue-400 to-indigo-600',
    description: 'SMD soldering, voltage regulators, power management & schematic entry'
  },

  // VLSI / Digital
  {
    id: 'verilog',
    name: 'Verilog',
    category: 'VLSI / Digital',
    icon: '🧩',
    proficiency: 86,
    gradient: 'from-cyan-400 to-blue-600',
    description: 'Hardware Description Language (HDL) module design & testbench verification'
  },
  {
    id: 'digital-logic',
    name: 'Digital Logic',
    category: 'VLSI / Digital',
    icon: '🔀',
    proficiency: 88,
    gradient: 'from-indigo-400 to-purple-600',
    description: 'Boolean algebra, Karnaugh maps & finite state machine (FSM) synthesis'
  },
  {
    id: 'cmos',
    name: 'CMOS Fundamentals',
    category: 'VLSI / Digital',
    icon: '🔬',
    proficiency: 84,
    gradient: 'from-emerald-400 to-teal-600',
    description: 'NMOS/PMOS transistor operation, logic gates & parasitic capacitance'
  },
  {
    id: 'rtl',
    name: 'RTL',
    category: 'VLSI / Digital',
    icon: '📐',
    proficiency: 85,
    gradient: 'from-orange-400 to-amber-600',
    description: 'Register-Transfer Level architecture & Vivado FPGA logic synthesis'
  },

  // Software
  {
    id: 'python',
    name: 'Python',
    category: 'Software',
    icon: '🐍',
    proficiency: 88,
    gradient: 'from-yellow-400 to-blue-500',
    description: 'Hardware automation scripts, NumPy signal processing & serial parsing'
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Software',
    icon: '⚡',
    proficiency: 90,
    gradient: 'from-yellow-300 to-yellow-500',
    description: 'ES6+ web programming & asynchronous event handling'
  },
  {
    id: 'react',
    name: 'React',
    category: 'Software',
    icon: '⚛️',
    proficiency: 92,
    gradient: 'from-blue-400 to-blue-600',
    description: 'Interactive UI web apps & 3D canvas integration'
  },
  {
    id: 'git',
    name: 'Git / GitHub',
    category: 'Software',
    icon: '📦',
    proficiency: 92,
    gradient: 'from-orange-500 to-red-500',
    description: 'Version control, branch workflows & embedded open-source collaboration'
  }
];
