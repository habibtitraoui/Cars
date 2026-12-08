import type {Locale} from '@/i18n/routing';

/** Every piece of editorial copy exists in all supported locales. */
export type LocalizedText = Record<Locale, string>;

export type VehicleCategory =
  | 'gt'
  | 'sports'
  | 'sedan'
  | 'suv'
  | 'convertible'
  | 'electric'
  | 'hypercar';

export type VehicleStatus = 'available' | 'reserved' | 'sold';

export type EngineType = 'v6' | 'v8' | 'v12' | 'electric' | 'hybrid';
export type TransmissionType = 'automatic' | 'dualClutch' | 'singleSpeed';
export type DrivetrainType = 'rwd' | 'awd' | 'fwd';

export interface VehicleSpecs {
  /** Horsepower */
  power: number;
  /** 0–100 km/h in seconds */
  acceleration: number;
  /** Top speed in km/h */
  topSpeed: number;
  engine: EngineType;
  transmission: TransmissionType;
  drivetrain: DrivetrainType;
  seats: number;
  /** Odometer reading in kilometres */
  mileage: number;
  year: number;
}

export interface Vehicle {
  slug: string;
  marque: string;
  model: string;
  category: VehicleCategory;
  status: VehicleStatus;
  featured: boolean;
  /** Asking price in USD */
  price: number;
  /** Primary photograph */
  image: string;
  /** Detail gallery, first entry duplicates the primary photograph */
  gallery: string[];
  exteriorColor: LocalizedText;
  description: LocalizedText;
  /** Keys resolved through `Vehicle.features.*` messages */
  features: string[];
  specs: VehicleSpecs;
  /** Electric range in kilometres (EV only) */
  range?: number;
  /** Battery capacity, display string (EV only) */
  battery?: string;
  /** Internal stock reference */
  stock: string;
}

export interface TimelineEntry {
  year: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface ShowroomInfo {
  phone: string;
  phoneHref: string;
  email: string;
  /** Google Maps query URL for directions */
  directionsUrl: string;
  coordinates: {lat: number; lng: number};
  social: {label: string; url: string}[];
  timeline: TimelineEntry[];
}
