import type {Vehicle} from './types';

/**
 * Static vehicle catalogue — no backend by design.
 * Prices are indicative asking prices in USD.
 */
export const vehicles: Vehicle[] = [
  {
    slug: 'aurelia-gt',
    marque: 'AURELIA',
    model: 'GT',
    category: 'gt',
    status: 'available',
    featured: true,
    price: 248000,
    image: '/images/vehicles/aurelia-gt.jpg',
    gallery: [
      '/images/vehicles/aurelia-gt.jpg',
      '/images/details/interior.jpg',
      '/images/details/wheel.jpg',
      '/images/details/rear.jpg'
    ],
    exteriorColor: {
      ar: 'فضي لوناري',
      fr: 'Argent Lunaris',
      en: 'Lunaris Silver'
    },
    description: {
      ar: 'جراند تورر مصمَّم للمسافات الطويلة: هيكل ألمنيوم مصقول، ومقصورة جلدية بلمسة دافئة، ومحرك V8 بقوة630 حصانًا يمتثل لأوامر السائق دون تردد. سيارة المسافات المثالية بين الجزائر العاصمة والصحراء.',
      fr: 'Un grand tourer conçu pour les longues distances : châssis en aluminium poli, habitacle en cuir chaud et un V8 de 630 ch qui répond au conducteur sans hésitation. La voiture idéale entre Alger et le Sahara.',
      en: 'A grand tourer built for long distances: polished aluminium structure, a warmly trimmed cabin and a 630 hp V8 that answers the driver without hesitation. The definitive car between Algiers and the desert.'
    },
    features: [
      'panoramicRoof',
      'premiumAudio',
      'airSuspension',
      'massageSeats',
      'headsUpDisplay',
      'matrixLed'
    ],
    specs: {
      power: 630,
      acceleration: 3.2,
      topSpeed: 330,
      engine: 'v8',
      transmission: 'dualClutch',
      drivetrain: 'rwd',
      seats: 4,
      mileage: 4200,
      year: 2025
    },
    stock: 'OB-2501'
  },
  {
    slug: 'veloce-coupe',
    marque: 'VELOCE',
    model: 'Cupé',
    category: 'sports',
    status: 'available',
    featured: true,
    price: 186000,
    image: '/images/vehicles/veloce.jpg',
    gallery: [
      '/images/vehicles/veloce.jpg',
      '/images/details/interior.jpg',
      '/images/details/wheel.jpg',
      '/images/details/rear.jpg'
    ],
    exteriorColor: {
      ar: 'أبيض لؤلؤي',
      fr: 'Blanc nacré',
      en: 'Pearl White'
    },
    description: {
      ar: 'سيارة رياضية نقيّة بوزن منخفض وموازنة مثالية: محرك V8 خلفي الموضع، وتعليق رياضي قابل للضبط، ومكابح كربونية سيراميكية. صُممت لتعيد تعريف المنعطفات لا لتقاومها.',
      fr: 'Une sportive pure, légère et parfaitement équilibrée : V8 central-arrière, suspension réglable et freins carbone-céramique. Conçue pour redéfinir les virages, pas pour les subir.',
      en: 'A pure sports car — light, poised and balanced: mid-rear V8, adjustable dampers and carbon-ceramic brakes. Built to redefine corners, not merely to survive them.'
    },
    features: [
      'carbonPack',
      'carbonCeramicBrakes',
      'premiumAudio',
      'ventilatedSeats',
      'wirelessCharging'
    ],
    specs: {
      power: 510,
      acceleration: 3.4,
      topSpeed: 315,
      engine: 'v8',
      transmission: 'dualClutch',
      drivetrain: 'rwd',
      seats: 2,
      mileage: 8900,
      year: 2024
    },
    stock: 'OB-2417'
  },
  {
    slug: 'solaris-one',
    marque: 'SOLARIS',
    model: 'One',
    category: 'hypercar',
    status: 'available',
    featured: true,
    price: 1450000,
    image: '/images/vehicles/solaris-one.jpg',
    gallery: [
      '/images/vehicles/solaris-one.jpg',
      '/images/details/interior.jpg',
      '/images/details/wheel.jpg',
      '/images/details/rear.jpg'
    ],
    exteriorColor: {
      ar: 'ذهبي شامبين',
      fr: 'Or champagne',
      en: 'Champagne Gold'
    },
    description: {
      ar: 'قطة نادرة من ألفي وعشرين: هيكل أحادي الهيكل من ألياف الكربون، وقيادة هجينة بقوة1020 حصان، وتسارع من0 إلى100 في2.5 ثانية. واحدة من خمس وعشرين سيارة في العالم، وهذه أولها تصل إلى الجزائر.',
      fr: 'Une rareté de2020 : monocoque carbone, hybride1020 ch,0 à100 km/h en2,5 s. L’une des vingt-cinq exemplaires au monde — et la première à arriver en Algérie.',
      en: 'A2020 rarity: carbon-fibre monocoque,1020 hp hybrid powertrain,0–100 km/h in2.5 seconds. One of twenty-five built worldwide — and the first to reach Algeria.'
    },
    features: [
      'carbonPack',
      'carbonCeramicBrakes',
      'raceTelemetry',
      'rearAxleSteering',
      'premiumAudio'
    ],
    specs: {
      power: 1020,
      acceleration: 2.5,
      topSpeed: 380,
      engine: 'hybrid',
      transmission: 'dualClutch',
      drivetrain: 'awd',
      seats: 2,
      mileage: 1100,
      year: 2025
    },
    stock: 'OB-2509'
  },
  {
    slug: 'sovereign-s',
    marque: 'SOVEREIGN',
    model: 'S',
    category: 'sedan',
    status: 'available',
    featured: false,
    price: 212000,
    image: '/images/vehicles/sovereign-s.jpg',
    gallery: [
      '/images/vehicles/sovereign-s.jpg',
      '/images/details/interior.jpg',
      '/images/details/wheel.jpg',
      '/images/details/rear.jpg'
    ],
    exteriorColor: {
      ar: 'أسود أوبسيديان',
      fr: 'Noir Obsidienne',
      en: 'Obsidian Black'
    },
    description: {
      ar: 'سيدان تنفيذية تُخفي القوة تحت الهدوء: محرك V8 بقوة571 حصانًا، ومقصورة معزولة صوتيًا بالكامل، ومقاعد خلفية بمدّي جلدي. الآلة التي تُدار بها الأعمال في الجزائر العاصمة.',
      fr: 'Une berline exécutive qui dissimule sa puissance sous le calme : V8 de571 ch, habitacle insonorisé et sièges arrière inclinables. La voiture avec laquelle se conduisent les affaires à Alger.',
      en: 'An executive saloon that hides its strength beneath composure:571 hp V8, total acoustic isolation and reclining rear seats. The car business runs on in Algiers.'
    },
    features: [
      'fourZoneClimate',
      'massageSeats',
      'premiumAudio',
      'nightVision',
      'adaptiveCruise',
      'panoramicRoof'
    ],
    specs: {
      power: 571,
      acceleration: 4.0,
      topSpeed: 305,
      engine: 'v8',
      transmission: 'automatic',
      drivetrain: 'awd',
      seats: 5,
      mileage: 15600,
      year: 2025
    },
    stock: 'OB-2444'
  },
  {
    slug: 'onyx-rs',
    marque: 'ONYX',
    model: 'RS',
    category: 'sedan',
    status: 'reserved',
    featured: false,
    price: 198000,
    image: '/images/vehicles/onyx-rs.jpg',
    gallery: [
      '/images/vehicles/onyx-rs.jpg',
      '/images/details/interior.jpg',
      '/images/details/wheel.jpg',
      '/images/details/rear.jpg'
    ],
    exteriorColor: {
      ar: 'أخضر سباق بريطاني داكن',
      fr: 'Vert anglais profond',
      en: 'British Racing Green'
    },
    description: {
      ar: 'سيدان بروح رياضية: محرك V8 مقوّى بقوة650 حصانًا، وتعليق رياضي منخفض، وفرامل ذهبية مميزة خلف الجناح. النسخة التي يبحث عنها من يعرف الفرق بين650 و500 حصان.',
      fr: 'Une berline à l’âme sportive : V8 biturbo de650 ch, châssis abaissé et étriers dorés derrière les jantes. La version que recherchent ceux qui savent la différence entre650 et500 ch.',
      en: 'A saloon with a sporting soul:650 hp biturbo V8, lowered chassis and gold calipers behind the spokes. The version sought by those who know the difference between650 and500 hp.'
    },
    features: [
      'carbonPack',
      'rearAxleSteering',
      'airSuspension',
      'premiumAudio',
      'headsUpDisplay',
      'ventilatedSeats'
    ],
    specs: {
      power: 650,
      acceleration: 3.3,
      topSpeed: 320,
      engine: 'v8',
      transmission: 'automatic',
      drivetrain: 'awd',
      seats: 5,
      mileage: 6300,
      year: 2024
    },
    stock: 'OB-2431'
  },
  {
    slug: 'meridian-x',
    marque: 'MERIDIAN',
    model: 'X',
    category: 'suv',
    status: 'available',
    featured: true,
    price: 175000,
    image: '/images/vehicles/meridian-x.jpg',
    gallery: [
      '/images/vehicles/meridian-x.jpg',
      '/images/details/interior.jpg',
      '/images/details/wheel.jpg',
      '/images/details/rear.jpg'
    ],
    exteriorColor: {
      ar: 'رمادي جرافيت',
      fr: 'Gris graphite',
      en: 'Graphite Grey'
    },
    description: {
      ar: 'دفع رباعي فاخر يجمع بين راحة الطريق الطويل وقدرة الطرق الوعرة: محرك V8 هجين، وتعليق هوائي متغيّر الارتفاع، ومقصورة سبعة مقاعد تُطوى بالكامل. ابن الطريق الصحراوي بامتياز.',
      fr: 'Un SUV de luxe qui marie le confort du grand autoroutier et l’offroad : V8 hybride, suspension pneumatique variable et sept sièges à plat. Le roi de la route du Sud.',
      en: 'A luxury SUV marrying long-distance comfort with real off-road ability: hybrid V8, height-adjustable air suspension and seven seats that fold flat. King of the southern road.'
    },
    features: [
      'airSuspension',
      'panoramicRoof',
      'fourZoneClimate',
      'premiumAudio',
      'adaptiveCruise',
      'nightVision'
    ],
    specs: {
      power: 500,
      acceleration: 4.7,
      topSpeed: 270,
      engine: 'hybrid',
      transmission: 'automatic',
      drivetrain: 'awd',
      seats: 7,
      mileage: 11200,
      year: 2025
    },
    stock: 'OB-2503'
  },
  {
    slug: 'bastion-lx',
    marque: 'BASTION',
    model: 'LX',
    category: 'suv',
    status: 'available',
    featured: false,
    price: 142000,
    image: '/images/vehicles/bastion-lx.jpg',
    gallery: [
      '/images/vehicles/bastion-lx.jpg',
      '/images/details/interior.jpg',
      '/images/details/wheel.jpg',
      '/images/details/rear.jpg'
    ],
    exteriorColor: {
      ar: 'عاجي',
      fr: 'Ivoire',
      en: 'Ivory'
    },
    description: {
      ar: 'دفع رباعي بحجم كامل يقدّم الراحة قبل كل شيء: محرك V6 هجين ناعم، وعزل ممتاز للصوت، ومقاعد جلدية مبرّدة. سيارة العائلة التي لا تساوم على الأناقة.',
      fr: 'Un SUV plein format qui place le confort avant tout : V6 hybride doux, isolation exemplaire et sièges cuir ventilés. La voiture de famille qui refuse de transiger sur l’élégance.',
      en: 'A full-size SUV that puts comfort first: smooth hybrid V6, exemplary isolation and ventilated leather. The family car that refuses to compromise on elegance.'
    },
    features: [
      'fourZoneClimate',
      'ventilatedSeats',
      'panoramicRoof',
      'premiumAudio',
      'adaptiveCruise',
      'wirelessCharging'
    ],
    specs: {
      power: 420,
      acceleration: 5.4,
      topSpeed: 240,
      engine: 'hybrid',
      transmission: 'automatic',
      drivetrain: 'awd',
      seats: 7,
      mileage: 23400,
      year: 2024
    },
    stock: 'OB-2408'
  },
  {
    slug: 'zephyr-r',
    marque: 'ZEPHYR',
    model: 'R',
    category: 'convertible',
    status: 'available',
    featured: false,
    price: 164000,
    image: '/images/vehicles/zephyr-r.jpg',
    gallery: [
      '/images/vehicles/zephyr-r.jpg',
      '/images/details/interior.jpg',
      '/images/details/wheel.jpg',
      '/images/details/rear.jpg'
    ],
    exteriorColor: {
      ar: 'أزرق محيطي عميق',
      fr: 'Bleu océan profond',
      en: 'Deep Ocean Blue'
    },
    description: {
      ar: 'مكشوفة بروح الجراند تورر: سقف قماشي يُفتح في11 ثانية، ومحرك V6 هجين بقوة450 حصانًا، ومقصورة جلدية عاجية تقاوم الشمس. صُنعت لطريق الساحل عند الغروب.',
      fr: 'Un cabriolet dans l’âme grand tourer : toit souple déployé en11 s, V6 hybride de450 ch et intérieur ivoire résistant au soleil. Faite pour la route côtière au coucher du soleil.',
      en: 'A roadster with a grand tourer’s soul: soft-top down in11 seconds, a450 hp hybrid V6 and sun-resistant ivory leather. Made for the coastal road at sunset.'
    },
    features: [
      'premiumAudio',
      'ventilatedSeats',
      'windDeflector',
      'wirelessCharging',
      'matrixLed'
    ],
    specs: {
      power: 450,
      acceleration: 3.8,
      topSpeed: 300,
      engine: 'hybrid',
      transmission: 'dualClutch',
      drivetrain: 'rwd',
      seats: 2,
      mileage: 5100,
      year: 2025
    },
    stock: 'OB-2506'
  },
  {
    slug: 'lumen-e',
    marque: 'LUMEN',
    model: 'E',
    category: 'electric',
    status: 'available',
    featured: false,
    price: 158000,
    image: '/images/vehicles/lumen-e.jpg',
    gallery: [
      '/images/vehicles/lumen-e.jpg',
      '/images/details/interior.jpg',
      '/images/details/wheel.jpg',
      '/images/details/rear.jpg'
    ],
    exteriorColor: {
      ar: 'أبيض لؤلؤي كهربائي',
      fr: 'Blanc nacré électrique',
      en: 'Electric Pearl White'
    },
    description: {
      ar: 'السيارة الكهترية التي تُثبت أن الصمت يمكن أن يكون فاخرًا:670 حصانًا عبر محركين، ومدى620 كيلومترًا، وشحنمن10% إلى80% في22 دقيقة. مثالية للمدينة وللمسافات الطويلة معًا.',
      fr: 'La berline électrique qui prouve que le silence peut être un luxe :670 ch bi-moteur,620 km d’autonomie et de10 à80 % en22 minutes. Parfaite pour la ville comme pour la route.',
      en: 'The electric saloon proving silence can be luxurious:670 hp dual-motor,620 km of range and10–80 % in22 minutes. Perfect for the city and the open road alike.'
    },
    features: [
      'premiumAudio',
      'headsUpDisplay',
      'wirelessCharging',
      'adaptiveCruise',
      'panoramicRoof',
      'fourZoneClimate'
    ],
    specs: {
      power: 670,
      acceleration: 3.1,
      topSpeed: 260,
      engine: 'electric',
      transmission: 'singleSpeed',
      drivetrain: 'awd',
      seats: 5,
      mileage: 2800,
      year: 2025
    },
    range: 620,
    battery: '102 kWh',
    stock: 'OB-2512'
  }
];

export const featuredVehicles = vehicles.filter((vehicle) => vehicle.featured);

export function getVehicle(slug: string): Vehicle | undefined {
  return vehicles.find((vehicle) => vehicle.slug === slug);
}

export function getRelatedVehicles(vehicle: Vehicle, limit = 3): Vehicle[] {
  const sameCategory = vehicles.filter(
    (v) => v.slug !== vehicle.slug && v.category === vehicle.category
  );
  const others = vehicles.filter(
    (v) => v.slug !== vehicle.slug && v.category !== vehicle.category
  );
  return [...sameCategory, ...others].slice(0, limit);
}
