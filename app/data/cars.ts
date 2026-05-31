export type CarColor = { name: string; hex: string };

export type CarFeature = {
  n: string;
  tag: string;
  title: string;
  body: string;
  img: string;
  stat: string;
  statLabel: string;
};

export type CarPerformance = {
  label: string;
  value: number;
  unit: string;
  icon: string;
  divisor?: number;
};

export type CarSpec = { key: string; val: string };

export type Car = {
  slug: string;
  name: string;
  series: string;
  tagline: string;
  description: string;
  heroImage: string;
  defaultColor: string;
  units: string;
  performance: CarPerformance[];
  specs: CarSpec[];
  features: CarFeature[];
  quickStats: { v: string; l: string }[];
};

export const CAR_COLORS: CarColor[] = [
  { name: 'Rosso Corsa', hex: '#c0392b' },
  { name: 'Nero Daytona', hex: '#1a1a1a' },
  { name: 'Bianco Avus', hex: '#e8e4de' },
  { name: 'Blu Pozzi', hex: '#1a3a6b' },
  { name: 'Giallo Modena', hex: '#f0a500' },
  { name: 'Verde British', hex: '#1a4a2a' },
];

export const CARS: Car[] = [
  {
    slug: 'gts-r',
    name: 'GTS R',
    series: 'Apex Series · Unit 01 of 99',
    tagline: 'Raw mechanical violence meets surgical precision.',
    description:
      'Born from 700 hours of wind-tunnel development. The GTS R exists at the intersection of raw mechanical violence and surgical Italian precision.',
    heroImage: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=1400&q=85',
    defaultColor: '#c0392b',
    units: '99 units',
    quickStats: [
      { v: '3.0s', l: '0–100' },
      { v: '710hp', l: 'Power' },
      { v: '320', l: 'km/h Top' },
      { v: 'V8TT', l: 'Engine' },
    ],
    performance: [
      { label: 'Top Speed', value: 320, unit: 'km/h', icon: '◈' },
      { label: '0–100 km/h', value: 30, unit: 's', icon: '◉', divisor: 10 },
      { label: 'Power Output', value: 710, unit: 'hp', icon: '◆' },
      { label: 'Engine Torque', value: 850, unit: 'Nm', icon: '◇' },
    ],
    specs: [
      { key: 'Engine', val: '3.9L Twin-Turbo V8' },
      { key: 'Displacement', val: '3,902 cc' },
      { key: 'Max Power', val: '710 hp @ 8,000 rpm' },
      { key: 'Max Torque', val: '850 Nm @ 3,000 rpm' },
      { key: 'Transmission', val: '7-Speed F1 DCT' },
      { key: 'Drive System', val: 'RWD + e-Diff' },
      { key: 'Dry Weight', val: '1,380 kg' },
      { key: 'Wheelbase', val: '2,650 mm' },
    ],
    features: [
      {
        n: '01', tag: 'Aerodynamics', title: 'Active Aero System',
        body: 'Adaptive front splitter and rear diffuser adjust 120 times per second, generating up to 320 kg of downforce at top speed.',
        img: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900&q=85',
        stat: '320kg', statLabel: 'Downforce',
      },
      {
        n: '02', tag: 'Chassis', title: 'Carbon Fibre Tub',
        body: 'Forged carbon monocoque delivering 46,000 Nm/° of torsional rigidity in just 78 kg of structure.',
        img: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=900&q=85',
        stat: '78 kg', statLabel: 'Tub Weight',
      },
      {
        n: '03', tag: 'Braking', title: 'Ceramic CCM-R Brakes',
        body: '420 mm ceramic discs with eight-piston Brembo calipers. Fade-free stops from 320 km/h in under 5.9 seconds.',
        img: 'https://images.unsplash.com/photo-1542282088-fe8426682b8f?w=900&q=85',
        stat: '5.9s', statLabel: '320→0 km/h',
      },
    ],
  },
  {
    slug: 'gts-turismo',
    name: 'GTS Turismo',
    series: 'Grand Tourer · Unlimited Production',
    tagline: 'Cross continents without surrendering the soul of a supercar.',
    description:
      'The Turismo redefines long-distance performance with adaptive cruise comfort, a 22-speaker B&O soundstage, and a powertrain tuned for effortless grand touring.',
    heroImage: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1400&q=85',
    defaultColor: '#1a3a6b',
    units: 'Open order',
    quickStats: [
      { v: '3.4s', l: '0–100' },
      { v: '640hp', l: 'Power' },
      { v: '305', l: 'km/h Top' },
      { v: 'V8TT', l: 'Engine' },
    ],
    performance: [
      { label: 'Top Speed', value: 305, unit: 'km/h', icon: '◈' },
      { label: '0–100 km/h', value: 34, unit: 's', icon: '◉', divisor: 10 },
      { label: 'Power Output', value: 640, unit: 'hp', icon: '◆' },
      { label: 'Engine Torque', value: 780, unit: 'Nm', icon: '◇' },
    ],
    specs: [
      { key: 'Engine', val: '3.9L Twin-Turbo V8' },
      { key: 'Displacement', val: '3,902 cc' },
      { key: 'Max Power', val: '640 hp @ 7,500 rpm' },
      { key: 'Max Torque', val: '780 Nm @ 3,500 rpm' },
      { key: 'Transmission', val: '8-Speed DCT' },
      { key: 'Drive System', val: 'AWD + Torque Vectoring' },
      { key: 'Dry Weight', val: '1,520 kg' },
      { key: 'Wheelbase', val: '2,680 mm' },
    ],
    features: [
      {
        n: '01', tag: 'Comfort', title: 'Adaptive GT Suspension',
        body: 'Magnetorheological dampers with GT mapping soften for highway miles and stiffen in Sport+ within 8 milliseconds.',
        img: 'https://images.unsplash.com/photo-1506015391300-4802dc74de2e?w=900&q=85',
        stat: '8ms', statLabel: 'Response',
      },
      {
        n: '02', tag: 'Interior', title: 'Artisan Cabin',
        body: 'Hand-stitched Alcantara and carbon trim across a 12-way memory seat with lumbar massage and heating.',
        img: 'https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=900&q=85',
        stat: '22', statLabel: 'Speakers',
      },
      {
        n: '03', tag: 'Range', title: 'Extended Fuel Cell',
        body: '80-litre tank and cylinder deactivation deliver 680 km of highway range without compromising throttle response.',
        img: 'https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?w=900&q=85',
        stat: '680km', statLabel: 'Highway Range',
      },
    ],
  },
  {
    slug: 'gts-competizione',
    name: 'GTS Competizione',
    series: 'Track Series · 250 units',
    tagline: 'Born on the circuit. Homologated for the street.',
    description:
      'Stripped, lowered, and sharpened. The Competizione carries a fixed rear wing, semi-slick tyres, and a track-calibrated ECU map developed at Monza.',
    heroImage: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1400&q=85',
    defaultColor: '#f0a500',
    units: '250 units',
    quickStats: [
      { v: '2.8s', l: '0–100' },
      { v: '750hp', l: 'Power' },
      { v: '325', l: 'km/h Top' },
      { v: 'V8TT', l: 'Engine' },
    ],
    performance: [
      { label: 'Top Speed', value: 325, unit: 'km/h', icon: '◈' },
      { label: '0–100 km/h', value: 28, unit: 's', icon: '◉', divisor: 10 },
      { label: 'Power Output', value: 750, unit: 'hp', icon: '◆' },
      { label: 'Engine Torque', value: 900, unit: 'Nm', icon: '◇' },
    ],
    specs: [
      { key: 'Engine', val: '3.9L Twin-Turbo V8 Track Spec' },
      { key: 'Displacement', val: '3,902 cc' },
      { key: 'Max Power', val: '750 hp @ 8,200 rpm' },
      { key: 'Max Torque', val: '900 Nm @ 2,800 rpm' },
      { key: 'Transmission', val: '7-Speed F1 DCT Race' },
      { key: 'Drive System', val: 'RWD + LSD' },
      { key: 'Dry Weight', val: '1,340 kg' },
      { key: 'Wheelbase', val: '2,650 mm' },
    ],
    features: [
      {
        n: '01', tag: 'Aero', title: 'Fixed Rear Wing',
        body: 'Carbon fibre wing generates 180 kg of rear downforce at 250 km/h with zero active adjustment latency.',
        img: 'https://images.unsplash.com/photo-1542282088-fe8426682b8f?w=900&q=85',
        stat: '180kg', statLabel: 'Rear Downforce',
      },
      {
        n: '02', tag: 'Tyres', title: 'Semi-Slick Cup 2R',
        body: 'Michelin Pilot Sport Cup 2R compound developed exclusively for the Competizione chassis geometry.',
        img: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=900&q=85',
        stat: '1:42', statLabel: 'Monza Lap',
      },
      {
        n: '03', tag: 'ECU', title: 'Track Map Calibration',
        body: 'Launch control, flat-shift, and traction maps tuned across 400 laps of Monza data logging.',
        img: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900&q=85',
        stat: '400', statLabel: 'Laps Tuned',
      },
    ],
  },
  {
    slug: 'spider',
    name: 'Spider',
    series: 'Open Top · 150 units',
    tagline: 'The sky is the only ceiling worth having.',
    description:
      'A retractable hardtop disappears in 14 seconds. The Spider shares the GTS R powertrain with open-air acoustics tuned by a concert-hall sound engineer.',
    heroImage: 'https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?w=1400&q=85',
    defaultColor: '#e8e4de',
    units: '150 units',
    quickStats: [
      { v: '3.1s', l: '0–100' },
      { v: '690hp', l: 'Power' },
      { v: '310', l: 'km/h Top' },
      { v: 'V8TT', l: 'Engine' },
    ],
    performance: [
      { label: 'Top Speed', value: 310, unit: 'km/h', icon: '◈' },
      { label: '0–100 km/h', value: 31, unit: 's', icon: '◉', divisor: 10 },
      { label: 'Power Output', value: 690, unit: 'hp', icon: '◆' },
      { label: 'Engine Torque', value: 820, unit: 'Nm', icon: '◇' },
    ],
    specs: [
      { key: 'Engine', val: '3.9L Twin-Turbo V8' },
      { key: 'Displacement', val: '3,902 cc' },
      { key: 'Max Power', val: '690 hp @ 7,900 rpm' },
      { key: 'Max Torque', val: '820 Nm @ 3,200 rpm' },
      { key: 'Transmission', val: '7-Speed F1 DCT' },
      { key: 'Roof', val: 'Retractable Hardtop · 14s' },
      { key: 'Dry Weight', val: '1,420 kg' },
      { key: 'Wheelbase', val: '2,650 mm' },
    ],
    features: [
      {
        n: '01', tag: 'Roof', title: 'Retractable Hardtop',
        body: 'Three-panel aluminium hardtop folds into the tonneau in 14 seconds at speeds up to 45 km/h.',
        img: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=900&q=85',
        stat: '14s', statLabel: 'Roof Cycle',
      },
      {
        n: '02', tag: 'Acoustics', title: 'Open-Air Intake Symphony',
        body: 'Resonator tubes channel induction noise directly to the cabin with a variable valve that opens above 4,000 rpm.',
        img: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=900&q=85',
        stat: '94dB', statLabel: 'Peak Intake',
      },
      {
        n: '03', tag: 'Design', title: 'Wind Deflector System',
        body: 'Active glass deflector rises automatically above 60 km/h to eliminate buffeting without compromising rear visibility.',
        img: 'https://images.unsplash.com/photo-1506015391300-4802dc74de2e?w=900&q=85',
        stat: '0', statLabel: 'Buffeting',
      },
    ],
  },
];

export function getCarBySlug(slug: string): Car | undefined {
  return CARS.find((c) => c.slug === slug);
}

export function getAllCarSlugs(): string[] {
  return CARS.map((c) => c.slug);
}
