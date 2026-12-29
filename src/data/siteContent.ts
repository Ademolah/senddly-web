export type ActionMode = 'send' | 'deliver' | 'fleet';
export type VehicleKind = 'BIKE' | 'VAN' | 'TRUCK';

export interface RoutePoint {
  x: number;
  y: number;
}

export interface HeroDispatchOrder {
  id: string;
  reference: string;
  item: string;
  destination: string;
  pickupLabel: string;
  dropoffLabel: string;
  cityCode: string;
  vehicle: VehicleKind;
  fareNaira: number;
  distanceKm: string;
  points: RoutePoint[];
  stageLabel: string;
  stageIndex: number;
}

export interface ParcelStat {
  id: string;
  sku: string;
  value: string;
  label: string;
  description: string;
  barcode: number[];
}

export interface ProcessStep {
  number: string;
  key: 'REQUEST' | 'OFFERS' | 'PICKUP' | 'TRANSIT' | 'PIN';
  title: string;
  detail: string;
  shortLabel: string;
  etaNote: string;
}

export interface WalkthroughStep {
  number: string;
  id: 'book' | 'offers' | 'chat' | 'pin';
  title: string;
  shortTitle: string;
  detail: string;
}

export interface RiderBid {
  id: string;
  name: string;
  initials: string;
  vehicle: string;
  rating: string;
  trips: string;
  eta: string;
  fareNaira: number;
  recommended?: boolean;
}

export interface SampleShipment {
  id: string;
  reference: string;
  recipient: string;
  address: string;
  distanceKm: string;
  fareNaira: number;
  status: 'DELIVERED' | 'CANCELLED';
}

export interface ChatMessage {
  id: string;
  sender: 'system' | 'rider' | 'sender';
  text: string;
  time?: string;
  read?: boolean;
}

export interface CityHub {
  code: string;
  name: string;
  subtitle: string;
  corridors: string;
  ctaLabel: string;
  mode: ActionMode;
  bayTone: 'live' | 'fleet';
}

export const HERO_ORDERS: HeroDispatchOrder[] = [
  {
    id: 'o1',
    reference: 'RYD-807048',
    item: 'Retail parcel',
    destination: 'Lekki Phase 1, Lagos',
    pickupLabel: 'VI',
    dropoffLabel: 'LEKKI',
    cityCode: 'LOS',
    vehicle: 'BIKE',
    fareNaira: 2150,
    distanceKm: '12.5 km',
    points: [
      { x: 66, y: 184 },
      { x: 168, y: 184 },
      { x: 168, y: 108 },
      { x: 304, y: 108 },
      { x: 356, y: 74 },
    ],
    stageLabel: 'IN TRANSIT',
    stageIndex: 1,
  },
  {
    id: 'o2',
    reference: 'RYD-566404',
    item: 'Signed documents',
    destination: 'Yaba, Lagos',
    pickupLabel: 'IKEJA',
    dropoffLabel: 'YABA',
    cityCode: 'LOS',
    vehicle: 'BIKE',
    fareNaira: 2650,
    distanceKm: '14.2 km',
    points: [
      { x: 76, y: 66 },
      { x: 184, y: 66 },
      { x: 184, y: 146 },
      { x: 274, y: 146 },
      { x: 344, y: 186 },
    ],
    stageLabel: 'PICKED UP',
    stageIndex: 1,
  },
  {
    id: 'o3',
    reference: 'RYD-410291',
    item: '4 fragile cartons',
    destination: 'Wuse II, Abuja',
    pickupLabel: 'GARKI',
    dropoffLabel: 'WUSE',
    cityCode: 'ABV',
    vehicle: 'VAN',
    fareNaira: 8400,
    distanceKm: '11.8 km',
    points: [
      { x: 74, y: 174 },
      { x: 142, y: 112 },
      { x: 264, y: 112 },
      { x: 348, y: 76 },
    ],
    stageLabel: 'PIN VERIFIED',
    stageIndex: 2,
  },
  {
    id: 'o4',
    reference: 'RYD-904112',
    item: 'Warehouse restock',
    destination: 'GRA Phase 2, Port Harcourt',
    pickupLabel: 'TRANS AMADI',
    dropoffLabel: 'GRA',
    cityCode: 'PHC',
    vehicle: 'TRUCK',
    fareNaira: 18500,
    distanceKm: '16.4 km',
    points: [
      { x: 86, y: 190 },
      { x: 222, y: 190 },
      { x: 222, y: 120 },
      { x: 332, y: 80 },
    ],
    stageLabel: 'ASSIGNED',
    stageIndex: 0,
  },
];

export const PARCEL_STATS: ParcelStat[] = [
  {
    id: 'hubs',
    sku: 'HUB-03',
    value: '3',
    label: 'Launch cities',
    description: 'Lagos, Abuja, and Port Harcourt corridors covered from day one.',
    barcode: [2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 2, 1],
  },
  {
    id: 'vehicles',
    sku: 'FLT-03',
    value: '3',
    label: 'Vehicle classes',
    description: 'Bike, Van, and Truck dispatch sized for documents to heavy loads.',
    barcode: [1, 2, 2, 1, 3, 1, 2, 1, 1, 3, 2, 1],
  },
  {
    id: 'pin',
    sku: 'SEC-04',
    value: '4-digit',
    label: 'Handover PIN',
    description: 'Every trip closes only after the recipient confirms the code.',
    barcode: [3, 1, 1, 2, 1, 3, 1, 2, 2, 1, 1, 2],
  },
  {
    id: 'kyc',
    sku: 'OPS-T2',
    value: 'Tier 2',
    label: 'Vetted riders',
    description: 'NIN checks, guarantors, and vehicle papers reviewed before approval.',
    barcode: [2, 2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 1],
  },
];

export const PAIN_TAGS: string[] = [
  'Price haggling',
  'Ghost riders',
  'Lost parcels',
  'Gate confusion',
  'Late pickups',
];

export const DIY_FRICTION_POINTS: Array<{ number: string; title: string; detail: string }> = [
  {
    number: '01',
    title: 'Calling random riders for quotes',
    detail: 'Repeating pickup details across chats just to compare unclear fares.',
  },
  {
    number: '02',
    title: 'No paper check before pickup',
    detail: 'Handing valuable goods to unverified bikes with no guarantor record.',
  },
  {
    number: '03',
    title: 'Zero live trip visibility',
    detail: 'Chasing status updates with missed calls once the package leaves the door.',
  },
  {
    number: '04',
    title: 'Disputed gate handovers',
    detail: 'Arguments over who collected a parcel when security signs nothing.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    key: 'REQUEST',
    shortLabel: 'Booked',
    title: 'Booked: route and vehicle set upfront',
    detail: 'Pick Bike, Van, or Truck using street and estate search built for Nigerian addresses.',
    etaNote: 'Order ID generated immediately',
  },
  {
    number: '02',
    key: 'OFFERS',
    shortLabel: 'Matched',
    title: 'Matched: compare upfront rider offers',
    detail: 'Choose a verified rider by Naira fare, vehicle class, and proximity before dispatch.',
    etaNote: 'No roadside price negotiation',
  },
  {
    number: '03',
    key: 'PICKUP',
    shortLabel: 'Picked up',
    title: 'Picked up: logged directly in-app',
    detail: 'Pickup events timestamp automatically and open a dedicated trip chat thread.',
    etaNote: 'Estate gate replies built in',
  },
  {
    number: '04',
    key: 'TRANSIT',
    shortLabel: 'In transit',
    title: 'In transit: tracked corridor to doorstep',
    detail: 'Follow progress live while your rider navigates cleanly to the drop-off zone.',
    etaNote: 'Direct call button if needed',
  },
  {
    number: '05',
    key: 'PIN',
    shortLabel: 'Verified',
    title: 'Verified: closed only with recipient PIN',
    detail: 'A unique 4-digit handover code locks proof of delivery before completion.',
    etaNote: 'Full shipment receipt archived',
  },
];

export const WALKTHROUGH_STEPS: WalkthroughStep[] = [
  {
    number: '01',
    id: 'book',
    title: 'Book your shipment in seconds',
    shortTitle: 'Book',
    detail:
      'Enter pickup and drop-off, choose Bike, Van, or Truck, and keep every past order organized in one ledger.',
  },
  {
    number: '02',
    id: 'offers',
    title: 'Compare upfront rider offers',
    shortTitle: 'Offers',
    detail:
      'See transparent Naira fares, ETA, ratings, and completed trips from vetted riders before confirming dispatch.',
  },
  {
    number: '03',
    id: 'chat',
    title: 'Coordinate pickup in live chat',
    shortTitle: 'Chat',
    detail:
      'Every job opens a dedicated thread tied to the order ID with one-tap gate instructions and voice calling.',
  },
  {
    number: '04',
    id: 'pin',
    title: 'Close with verified PIN handover',
    shortTitle: 'PIN',
    detail:
      'Delivery completes only after the recipient reads the 4-digit PIN, giving both sides clean proof of custody.',
  },
];

export const RIDER_OFFERS: RiderBid[] = [
  {
    id: 'b1',
    name: 'John M.',
    initials: 'JM',
    vehicle: 'Bike / 42L box',
    rating: '4.9',
    trips: '184 trips',
    eta: '4 min away',
    fareNaira: 2150,
    recommended: true,
  },
  {
    id: 'b2',
    name: 'Chinedu A.',
    initials: 'CA',
    vehicle: 'Bike / 38L box',
    rating: '4.8',
    trips: '112 trips',
    eta: '6 min away',
    fareNaira: 2300,
  },
  {
    id: 'b3',
    name: 'Bola S.',
    initials: 'BS',
    vehicle: 'Bike / 45L box',
    rating: '4.9',
    trips: '240 trips',
    eta: '9 min away',
    fareNaira: 2100,
  },
];

export const SAMPLE_SHIPMENTS: SampleShipment[] = [
  {
    id: 's1',
    reference: 'RYD-807048',
    recipient: 'Tomilola',
    address: 'Admiralty Way, Lekki Phase 1',
    distanceKm: '12.5 km',
    fareNaira: 2150,
    status: 'DELIVERED',
  },
  {
    id: 's2',
    reference: 'RYD-123285',
    recipient: 'Tomi',
    address: 'Adeola Odeku, Victoria Island',
    distanceKm: '14.2 km',
    fareNaira: 2650,
    status: 'DELIVERED',
  },
];

export const INITIAL_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: 'sys-1',
    sender: 'system',
    text: 'Rider assigned - Use this chat to coordinate pickup details.',
  },
  {
    id: 'sys-2',
    sender: 'system',
    text: 'Parcel picked up - Now in transit to drop-off.',
  },
  {
    id: 'm1',
    sender: 'rider',
    text: 'Hello',
    time: '12:26 AM',
  },
  {
    id: 'm2',
    sender: 'sender',
    text: 'I am waiting',
    time: '12:26 AM',
    read: true,
  },
];

export const QUICK_REPLIES: string[] = [
  'Coming down now',
  'Use the main entrance',
  'Leave with gate security',
];

export const CITY_HUBS: CityHub[] = [
  {
    code: 'LOS',
    name: 'Lagos',
    subtitle: 'Same-day dispatch across Island & Mainland',
    corridors: 'VI, Ikoyi, Lekki, Ikeja, Yaba, Surulere, Ajah',
    ctaLabel: 'Dispatch in Lagos',
    mode: 'send',
    bayTone: 'live',
  },
  {
    code: 'ABV',
    name: 'Abuja',
    subtitle: 'Fast courier routes across central districts',
    corridors: 'Wuse, Maitama, Garki, Jabi, Gwarinpa, Asokoro',
    ctaLabel: 'Dispatch in Abuja',
    mode: 'send',
    bayTone: 'live',
  },
  {
    code: 'PHC',
    name: 'Port Harcourt',
    subtitle: 'Reliable urban and commercial delivery runs',
    corridors: 'GRA Phases 1-3, Trans Amadi, Rumuokwuta, Peter Odili',
    ctaLabel: 'Dispatch in PH',
    mode: 'send',
    bayTone: 'live',
  },
  {
    code: 'FLT',
    name: 'Fleet Partners',
    subtitle: 'Multiple bikes, vans, trucks & riders',
    corridors: 'Centralized KYC, document expiry alerts & trip audits',
    ctaLabel: 'Register a fleet',
    mode: 'fleet',
    bayTone: 'fleet',
  },
];
