export type SceneModeId =
  | 'idle'
  | 'nav_drive'
  | 'stoplight'
  | 'emergency'
  | 'shutdown'
  | 'interieur'
  | 'signaal'
  | 'gordels'
  | 'deuren';

export type HeadlightModeId = 'auto' | 'off' | 'drl' | 'low' | 'high';
export type TurnSignalModeId = 'auto' | 'left' | 'right' | 'hazard';
export type PdcViewModeId = 'both' | 'front' | 'rear';
export type ParkingMotionId = 'reverse' | 'forward' | 'hold';

export interface LiveVehicleControls {
  /** Manual steering angle in degrees (-30 = right, +30 = left; +X is left in car coords) */
  steerDeg: number;
  headlightMode: HeadlightModeId;
  brakeOverride: boolean;
  turnSignalMode: TurnSignalModeId;
  interiorLedsOn: boolean;
  pdcViewMode: PdcViewModeId;
  parkingMotion: ParkingMotionId;
  visualizerActive: boolean;
}

export interface NavDestination {
  id: string;
  name: string;
  subtitle: string;
  distanceKm: number;
  etaMin: number;
  nextTurn: string;
  nextTurnDistM: number;
  roadName: string;
}

export const PRESET_DESTINATIONS: NavDestination[] = [
  {
    id: 'amsterdam-cs',
    name: 'Amsterdam Centraal',
    subtitle: 'Stationsplein 9, Amsterdam',
    distanceKm: 42.6,
    etaMin: 34,
    nextTurn: 'Rechtsaf richting A10 Ring Noord',
    nextTurnDistM: 450,
    roadName: 'A10 Ring Amsterdam',
  },
  {
    id: 'rotterdam-erasmus',
    name: 'Erasmusbrug Rotterdam',
    subtitle: 'Wilhelminakade, Rotterdam',
    distanceKm: 58.2,
    etaMin: 44,
    nextTurn: 'Aanhouden links richting A16 Centrum',
    nextTurnDistM: 650,
    roadName: 'A16 Van Brienenoord',
  },
  {
    id: 'utrecht-dom',
    name: 'Utrecht Centrum · Domplein',
    subtitle: 'Domplein 21, Utrecht',
    distanceKm: 19.4,
    etaMin: 18,
    nextTurn: 'Neem afrit 7 richting Utrecht-Centrum',
    nextTurnDistM: 320,
    roadName: 'A2 Knooppunt Oudenrijn',
  },
  {
    id: 'eindhoven-strijp',
    name: 'Strijp-S Eindhoven',
    subtitle: 'Torenallee 20, Eindhoven',
    distanceKm: 74.1,
    etaMin: 52,
    nextTurn: 'Rechtsaf de Philitelaan op',
    nextTurnDistM: 500,
    roadName: 'N2 Randweg Eindhoven',
  },
  {
    id: 'scheveningen',
    name: 'Scheveningen Boulevard',
    subtitle: 'Strandweg 150, Den Haag',
    distanceKm: 63.0,
    etaMin: 48,
    nextTurn: 'Rechtdoor via Hubertustunnel',
    nextTurnDistM: 800,
    roadName: 'A12 Utrechtsebaan',
  },
];

export interface CanbusScenarioInfo {
  id: SceneModeId;
  label: string;
  canSignal: string;
  headline: string;
  behavior: string;
}

export const CANBUS_SCENARIO_INFO: Record<SceneModeId, CanbusScenarioInfo> = {
  idle: {
    id: 'idle',
    label: 'Idle / Ready',
    canSignal: 'CAN 0x108 · IGN_ON · GEAR_P · 0 km/h',
    headline: 'Geparkeerd & Contact Aan',
    behavior:
      'Astra staat rustig in de rode OLED-toerentellerring met DRL-verlichting aan en subtiele showroom-shading klaar voor vertrek of adresinvoer.',
  },
  nav_drive: {
    id: 'nav_drive',
    label: 'GPS Rijden',
    canSignal: 'CAN 0x214 · DRIVE · GPS_ACTIVE',
    headline: '180° Draai & Achterview GPS',
    behavior:
      'Bij het klikken op een adres draait de Astra met sturende wielen 180° om, schakelt de camera naar achterview en opent de rode 3D-routegeleiding.',
  },
  stoplight: {
    id: 'stoplight',
    label: 'Stoplicht',
    canSignal: 'CAN 0x185 · BRAKE_ON · AUTO_HOLD · 0 km/h',
    headline: 'Stilstand & Remlicht Focus',
    behavior:
      'CANBUS detecteert 0 km/h met rempedaal: auto duikt subtiel in de veren, remlichten en derde remlicht lichten felrood op en Auto-Hold wordt actief.',
  },
  emergency: {
    id: 'emergency',
    label: 'Hulpdienst',
    canSignal: 'V2X / CAN 0x510 · EMERGENCY_APPROACH',
    headline: 'Ambulance / Politie Nadert',
    behavior:
      'Rood/blauwe reflecties lichten op over de achterruit, het rechter knipperlicht gaat aan en de Astra wijkt vloeiend uit naar de rechterstrook.',
  },
  shutdown: {
    id: 'shutdown',
    label: 'Contact Uit',
    canSignal: 'CAN 0x108 · IGN_OFF · SLEEP_SEQ',
    headline: 'Afremmen & Slaapstand',
    behavior:
      'Remt vloeiend af vanuit de rijstand naar 0 km/h, keert terug naar close-up en dimt koplampen en interieur-LEDs naar diepzwart.',
  },
  interieur: {
    id: 'interieur',
    label: 'Interieur LED',
    canSignal: 'CAN 0x240 · AMBIENT_LED_ON · CABIN',
    headline: 'Leer/Stof Stoelen & Voeten-LEDs',
    behavior:
      'Close-up van de zwart-leren sportstoelen met donkergrijze stof en realistische rode voetruimte- en middenconsole-LEDs.',
  },
  signaal: {
    id: 'signaal',
    label: 'PDC Radar',
    canSignal: 'CAN 0x3A2 · PDC_ACTIVE · REVERSE/LOW_SPD',
    headline: '3-Zone Parkeersensoren',
    behavior:
      'Bij achteruitrijden of laag tempo springt het 3D-bovenaanzicht direct naar de 3-zone groen/oranje/rode PDC-radar rondom de bumpers.',
  },
  deuren: {
    id: 'deuren',
    label: 'Deuren',
    canSignal: 'CAN 0x2F0 · DOOR_AJAR_ALERT',
    headline: 'Open Portier / Klep Detectie',
    behavior:
      'Zodra een portier, motorkap of achterklep opengaat, klapt exact dat paneel in 3D open met een lopende rode waarschuwingscontour.',
  },
  gordels: {
    id: 'gordels',
    label: 'Gordels',
    canSignal: 'CAN 0x31C · SEATBELT_UNFASTENED',
    headline: '5-Zits Gordelwaarschuwing',
    behavior:
      'Bij een losse gordel duikt de camera door een X-ray dak direct naar de betreffende stoel(en) met pulserende rode gordelmarkering.',
  },
};

export type SignalBlinkSpeedId = 'slow' | 'normal' | 'fast';

export const SIGNAL_BLINK_SPEEDS: Array<{
  id: SignalBlinkSpeedId;
  label: string;
  hz: number;
}> = [
  { id: 'slow', label: 'Rustig', hz: 0.75 },
  { id: 'normal', label: 'Normaal', hz: 1.2 },
  { id: 'fast', label: 'Snel', hz: 1.85 },
];

/**
 * Parkeersensor (PDC) afstandsniveau per sector:
 *  - 'uit':    niet verlicht (standby zonder animatie)
 *  - 'groen':  buitenste groene zone actief
 *  - 'oranje': buitenste groen + middelste oranje zone actief
 *  - 'rood':   groen + oranje + binnenste knipperende rode gevarenzone actief
 */
export type PdcLevelId = 'uit' | 'groen' | 'oranje' | 'rood';
export type PdcEndId = 'front' | 'rear';
export type PdcSectorId = 'left' | 'center' | 'right';
export type PdcZoneKey = `${PdcEndId}-${PdcSectorId}`;

export interface PdcEndLevels {
  left: PdcLevelId;
  center: PdcLevelId;
  right: PdcLevelId;
}

export const PDC_LEVEL_ORDER: PdcLevelId[] = ['uit', 'groen', 'oranje', 'rood'];

export const PDC_LEVEL_META: Record<
  PdcLevelId,
  { label: string; shortLabel: string; hex: string }
> = {
  uit: { label: 'Uit', shortLabel: 'Uit', hex: '#475569' },
  groen: { label: 'Groen', shortLabel: 'Groen', hex: '#10E868' },
  oranje: { label: 'Oranje', shortLabel: 'Oranje', hex: '#FF8C00' },
  rood: { label: 'Rood', shortLabel: 'Rood', hex: '#FF2B14' },
};

export function cyclePdcLevel(level: PdcLevelId): PdcLevelId {
  const idx = PDC_LEVEL_ORDER.indexOf(level);
  return PDC_LEVEL_ORDER[(idx + 1) % PDC_LEVEL_ORDER.length];
}

export type SeatbeltZoomStyleId =
  | 'windshield-panoramic'
  | 'door-open-zoom'
  | 'top-cockpit';

export type SeatId =
  | 'bestuurder'
  | 'bijrijder'
  | 'linksachter'
  | 'middenachter'
  | 'rechtsachter';

/**
 * `true` = gordel NIET om (waarschuwing / glow actief!)
 * `false` = gordel vast / in orde (geen glow)
 */
export type UnfastenedSeatMap = Record<SeatId, boolean>;

export interface SeatPreset {
  id: SeatId;
  label: string;
  shortLabel: string;
  row: 'front' | 'rear';
  side: 'left' | 'center' | 'right';
}

export const SEAT_PRESETS: SeatPreset[] = [
  {
    id: 'bestuurder',
    label: 'Bestuurder (LV)',
    shortLabel: 'Bestuurder',
    row: 'front',
    side: 'left',
  },
  {
    id: 'bijrijder',
    label: 'Bijrijder (RV)',
    shortLabel: 'Bijrijder',
    row: 'front',
    side: 'right',
  },
  {
    id: 'linksachter',
    label: 'Linksachter',
    shortLabel: 'Linksachter',
    row: 'rear',
    side: 'left',
  },
  {
    id: 'middenachter',
    label: 'Middenachter',
    shortLabel: 'Midden',
    row: 'rear',
    side: 'center',
  },
  {
    id: 'rechtsachter',
    label: 'Rechtsachter',
    shortLabel: 'Rechtsachter',
    row: 'rear',
    side: 'right',
  },
];

export const SEATBELT_ZOOM_STYLES: Array<{
  id: SeatbeltZoomStyleId;
  label: string;
  shortLabel: string;
  description: string;
}> = [
  {
    id: 'windshield-panoramic',
    label: 'Voorruit + X-Ray Dak',
    shortLabel: 'Voorruit + Dak',
    description: 'Snelle duik over de voorruit met transparant dak op alle 5 stoelen',
  },
  {
    id: 'door-open-zoom',
    label: 'Deur Open + Inzoom',
    shortLabel: 'Deur open',
    description: 'Zijdeuren klappen strak open en de camera zoomt scherp de cabine in',
  },
  {
    id: 'top-cockpit',
    label: 'Bovenaanzicht 5 Stoelen',
    shortLabel: 'Bovenaanzicht',
    description: 'Hoog 3D-dashboardperspectief met alle 5 stoelen direct in beeld',
  },
];

export function createDefaultUnfastenedSeats(): UnfastenedSeatMap {
  return {
    bestuurder: false,
    bijrijder: true,
    linksachter: false,
    middenachter: true,
    rechtsachter: false,
  };
}

export function createAllSeatsState(unfastened: boolean): UnfastenedSeatMap {
  return {
    bestuurder: unfastened,
    bijrijder: unfastened,
    linksachter: unfastened,
    middenachter: unfastened,
    rechtsachter: unfastened,
  };
}

export type DoorPartId =
  | 'achterbak'
  | 'motorkap'
  | 'linksvoor'
  | 'rechtsvoor'
  | 'linksachter'
  | 'rechtsachter';

export type DoorStateMap = Record<DoorPartId, boolean>;

export interface DoorPreset {
  id: DoorPartId;
  label: string;
  shortLabel: string;
  fileSlug: string;
  description: string;
}

export const DOOR_PRESETS: DoorPreset[] = [
  {
    id: 'achterbak',
    label: 'Achterbak open',
    shortLabel: 'Achterbak',
    fileSlug: 'achterbak-open',
    description: 'Stationwagen achterklep open met gasveren en pulserende rode glow',
  },
  {
    id: 'motorkap',
    label: 'Motorkap open',
    shortLabel: 'Motorkap',
    fileSlug: 'motorkap-open',
    description: 'Motorkap omhoog met zichtbare motorruimte en pulserende rode glow',
  },
  {
    id: 'linksvoor',
    label: 'Linksvoor deur',
    shortLabel: 'Linksvoor',
    fileSlug: 'deur-linksvoor',
    description: 'Bestuurdersdeur open met pulserende lopende rode glow',
  },
  {
    id: 'rechtsvoor',
    label: 'Rechtsvoor deur',
    shortLabel: 'Rechtsvoor',
    fileSlug: 'deur-rechtsvoor',
    description: 'Passagiersdeur rechtsvoor open met pulserende lopende rode glow',
  },
  {
    id: 'linksachter',
    label: 'Linksachter deur',
    shortLabel: 'Linksachter',
    fileSlug: 'deur-linksachter',
    description: 'Achterdeur links open met pulserende lopende rode glow',
  },
  {
    id: 'rechtsachter',
    label: 'Rechtsachter deur',
    shortLabel: 'Rechtsachter',
    fileSlug: 'deur-rechtsachter',
    description: 'Achterdeur rechts open met pulserende lopende rode glow',
  },
];

export type GlowColorId = 'red' | 'amber' | 'cyan' | 'white' | 'emerald';

export interface GlowColorOption {
  id: GlowColorId;
  label: string;
  primaryHex: string;
  secondaryHex: string;
  swatch: string;
}

export const GLOW_COLORS: GlowColorOption[] = [
  {
    id: 'red',
    label: 'Rood',
    primaryHex: '#FF2B14',
    secondaryHex: '#FF8A65',
    swatch: '#FF2B14',
  },
  {
    id: 'amber',
    label: 'Amber',
    primaryHex: '#FF9D00',
    secondaryHex: '#FFF1B8',
    swatch: '#F59E0B',
  },
  {
    id: 'cyan',
    label: 'Cyaan',
    primaryHex: '#00D9FF',
    secondaryHex: '#D6FAFF',
    swatch: '#06B6D4',
  },
  {
    id: 'white',
    label: 'Wit',
    primaryHex: '#DCEBFF',
    secondaryHex: '#FFFFFF',
    swatch: '#E2E8F0',
  },
  {
    id: 'emerald',
    label: 'Groen',
    primaryHex: '#10E88A',
    secondaryHex: '#D1FFE9',
    swatch: '#10B981',
  },
];

export type VideoResolutionId = '4k' | '1080p' | 'square1080';

export interface VideoResolutionOption {
  id: VideoResolutionId;
  label: string;
  width: number;
  height: number;
  bitrate: number;
}

export const VIDEO_RESOLUTIONS: VideoResolutionOption[] = [
  {
    id: '4k',
    label: '4K UHD (3840×2160)',
    width: 3840,
    height: 2160,
    bitrate: 32_000_000,
  },
  {
    id: '1080p',
    label: '1080p HD (1920×1080)',
    width: 1920,
    height: 1080,
    bitrate: 14_000_000,
  },
  {
    id: 'square1080',
    label: 'Vierkant (1080×1080)',
    width: 1080,
    height: 1080,
    bitrate: 12_000_000,
  },
];

export interface ColorPreset {
  id: string;
  label: string;
  hex: string;
}

export const DEFAULT_PLATE_TEXT = 'MAXIMUS';
export const DEFAULT_CAR_COLOR = '#0b0d12';
export const DEFAULT_GLOW_COLOR = '#FF2B14';
export const DEFAULT_FLOOR_COLOR = '#030305';
export const DEFAULT_BG_COLOR = '#000000';

export const CAR_PAINT_PRESETS: ColorPreset[] = [
  { id: 'black', label: 'Saffierzwart', hex: '#0d1016' },
  { id: 'silver', label: 'Zilver', hex: '#9aa4b2' },
  { id: 'white', label: 'Wit', hex: '#e5e9f0' },
  { id: 'graphite', label: 'Antraciet', hex: '#373e4a' },
  { id: 'red', label: 'Rood', hex: '#8f111c' },
  { id: 'blue', label: 'Blauw', hex: '#143366' },
];

export const FLOOR_COLOR_PRESETS: ColorPreset[] = [
  { id: 'showroom-dark', label: 'Donker Studio', hex: '#0d1118' },
  { id: 'asphalt', label: 'Asfalt', hex: '#262b33' },
  { id: 'concrete', label: 'Beton', hex: '#555d69' },
  { id: 'pure-black', label: 'Zwart', hex: '#050608' },
  { id: 'white-studio', label: 'Wit Studio', hex: '#d8dee8' },
];

export type SceneBackdropId =
  | 'transparent'
  | 'studio-dark'
  | 'pure-black'
  | 'chroma-green'
  | 'custom-color';

export const SCENE_BACKDROPS: Array<{
  id: SceneBackdropId;
  label: string;
  hint: string;
}> = [
  {
    id: 'studio-dark',
    label: 'Donker Studio',
    hint: 'Showroom met vloer & subtiele schaduw',
  },
  {
    id: 'transparent',
    label: 'Transparant',
    hint: 'WebM VP9 met echt alfakanaal',
  },
  {
    id: 'pure-black',
    label: 'Puur Zwart',
    hint: 'Diepzwart (#000000) achtergrond',
  },
  {
    id: 'chroma-green',
    label: 'Chroma Green',
    hint: 'Felgroen (#00FF00) voor elke video-editor',
  },
  {
    id: 'custom-color',
    label: 'Eigen kleur',
    hint: 'Vrije achtergrondkleur naar keuze',
  },
];

export const LOOP_DURATIONS = [8, 12, 16, 24] as const;
export type LoopDurationSec = (typeof LOOP_DURATIONS)[number];

export interface VideoExportConfig {
  resolution: VideoResolutionId;
  durationSec: LoopDurationSec;
  fps: 30 | 60;
  backdrop: SceneBackdropId;
}

export interface ExportProgressState {
  active: boolean;
  progress: number;
  label: string;
  batchIndex?: number;
  batchTotal?: number;
}

export function createSingleDoorState(activePart: DoorPartId | null): DoorStateMap {
  return {
    achterbak: activePart === 'achterbak',
    motorkap: activePart === 'motorkap',
    linksvoor: activePart === 'linksvoor',
    rechtsvoor: activePart === 'rechtsvoor',
    linksachter: activePart === 'linksachter',
    rechtsachter: activePart === 'rechtsachter',
  };
}

export type RearCamStyleId = 'oem' | 'studio-glow';
