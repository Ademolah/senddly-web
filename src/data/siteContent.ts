export type ActionMode = 'send' | 'deliver' | 'fleet';
export type VehicleKind = 'BIKE' | 'VAN' | 'TRUCK';
export type CityCode = 'LOS' | 'ABV' | 'PHC';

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
  cityCode: CityCode;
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
  key: 'REQUEST' | 'OFFERS' | 'PICKUP' | 'TRANSIT' | 'VERIFY';
  title: string;
  detail: string;
  shortLabel: string;
  etaNote: string;
}

export interface WalkthroughStep {
  number: string;
  id: 'book' | 'offers' | 'chat' | 'confirm';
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
  code: CityCode | 'FLT';
  name: string;
  subtitle: string;
  corridors: string;
  ctaLabel: string;
  targetPath: string;
  bayTone: 'live' | 'fleet';
}

export interface CityDetail {
  code: CityCode;
  name: string;
  headline: string;
  summary: string;
  zones: string[];
  vehicles: VehicleKind[];
  hubNote: string;
}

export interface VehicleClassInfo {
  id: VehicleKind;
  name: string;
  subtitle: string;
  capacityLabel: string;
  bestFor: string;
  dispatchNote: string;
}

export interface FaqItem {
  question: string;
  answer: string;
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
    stageLabel: 'DELIVERED',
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
    id: 'handover',
    sku: 'SEC-04',
    value: 'Verified',
    label: 'Handover proof',
    description: 'Every trip closes only after confirmed recipient sign-off.',
    barcode: [3, 1, 1, 2, 1, 3, 1, 2, 2, 1, 1, 2],
  },
  {
    id: 'screening',
    sku: 'OPS-ID',
    value: 'Vetted',
    label: 'Approved riders',
    description: 'Identity checks, guarantors, and vehicle papers reviewed before approval.',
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
    key: 'VERIFY',
    shortLabel: 'Verified',
    title: 'Verified: confirmed at the doorstep',
    detail: 'Trips close only after the recipient confirms receipt, locking proof of delivery.',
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
    id: 'confirm',
    title: 'Close with confirmed delivery',
    shortTitle: 'Confirm',
    detail:
      'Delivery completes only after the recipient confirms receipt, giving both sides clean proof of custody.',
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
    ctaLabel: 'Explore Lagos hub',
    targetPath: '/cities#LOS',
    bayTone: 'live',
  },
  {
    code: 'ABV',
    name: 'Abuja',
    subtitle: 'Fast courier routes across central districts',
    corridors: 'Wuse, Maitama, Garki, Jabi, Gwarinpa, Asokoro',
    ctaLabel: 'Explore Abuja hub',
    targetPath: '/cities#ABV',
    bayTone: 'live',
  },
  {
    code: 'PHC',
    name: 'Port Harcourt',
    subtitle: 'Reliable urban and commercial delivery runs',
    corridors: 'GRA Phases 1-3, Trans Amadi, Rumuokwuta, Peter Odili',
    ctaLabel: 'Explore PH hub',
    targetPath: '/cities#PHC',
    bayTone: 'live',
  },
  {
    code: 'FLT',
    name: 'Fleet Partners',
    subtitle: 'Multiple bikes, vans, trucks & riders',
    corridors: 'Centralized screening, document expiry alerts & trip audits',
    ctaLabel: 'Manage a fleet',
    targetPath: '/fleet',
    bayTone: 'fleet',
  },
];

export const CITY_DETAILS: CityDetail[] = [
  {
    code: 'LOS',
    name: 'Lagos',
    headline: 'Island, Mainland & Lekki corridor dispatch',
    summary:
      'Built for dense estate layouts, commercial towers, and cross-bridge deliveries with street-level Nigerian address search and structured gate coordination.',
    zones: [
      'Victoria Island',
      'Ikoyi',
      'Lekki Phase 1',
      'Ajah',
      'Ikeja',
      'Yaba',
      'Surulere',
      'Maryland',
    ],
    vehicles: ['BIKE', 'VAN', 'TRUCK'],
    hubNote: 'Full Bike, Van, and Truck routing active across commercial corridors.',
  },
  {
    code: 'ABV',
    name: 'Abuja',
    headline: 'Fast cross-district courier coverage',
    summary:
      'Designed for office documents, e-commerce boxes, and scheduled bulk runs moving smoothly between central business zones and residential estates.',
    zones: ['Wuse I & II', 'Maitama', 'Garki', 'Jabi', 'Gwarinpa', 'Asokoro', 'Utako', 'Central Area'],
    vehicles: ['BIKE', 'VAN', 'TRUCK'],
    hubNote: 'Upfront rider offers with direct in-app gate instructions and confirmed drop-offs.',
  },
  {
    code: 'PHC',
    name: 'Port Harcourt',
    headline: 'Urban parcels and industrial supply routes',
    summary:
      'Connecting retail stores, offices, and industrial corridors with vetted riders, inspected delivery boxes, and documented custody from pickup to drop-off.',
    zones: [
      'GRA Phase 1',
      'GRA Phase 2',
      'GRA Phase 3',
      'Trans Amadi',
      'Rumuokwuta',
      'Peter Odili Road',
      'Old GRA',
      'D-Line',
    ],
    vehicles: ['BIKE', 'VAN', 'TRUCK'],
    hubNote: 'Suitable for single retail drops through scheduled multi-ton restocks.',
  },
];

export const VEHICLE_CLASSES: VehicleClassInfo[] = [
  {
    id: 'BIKE',
    name: 'Bike',
    subtitle: 'Documents & small parcels',
    capacityLabel: 'Up to 15 kg',
    bestFor: 'Envelopes, retail bags, food orders, keys, and pharmacy packages.',
    dispatchNote: 'Fastest point-to-point urban dispatch',
  },
  {
    id: 'VAN',
    name: 'Van',
    subtitle: 'Boxes & fragile items',
    capacityLabel: 'Up to 600 kg',
    bestFor: 'Multiple cartons, electronics, event items, and fragile stock.',
    dispatchNote: 'Enclosed cargo space across city zones',
  },
  {
    id: 'TRUCK',
    name: 'Truck',
    subtitle: 'Bulk & heavy loads',
    capacityLabel: 'Multi-ton loads',
    bestFor: 'Warehouse restocks, furniture, appliances, and palletized freight.',
    dispatchNote: 'Scheduled commercial & heavy hauls',
  },
];

export const FLEET_CAPABILITIES = [
  {
    title: 'Multi-vehicle onboarding',
    detail:
      'Register dispatch bikes, enclosed vans, and cargo trucks under one commercial operator account.',
  },
  {
    title: 'Rider screening & guarantors',
    detail:
      'Every rider completes identity verification, guarantor checks, and document screening before jobs unlock.',
  },
  {
    title: 'Roadworthiness & insurance tracking',
    detail:
      'Keep plate numbers, insurance dates, roadworthiness certificates, and box inspections organized.',
  },
  {
    title: 'Full approval audit history',
    detail:
      'Operations decisions log reviewer identity, status changes, and timestamps for clean compliance.',
  },
];

export const FLEET_COMPARE_ROWS = [
  {
    capability: 'Vehicle classes supported',
    individual: '1 vehicle per rider',
    fleet: 'Multiple bikes, vans & trucks',
  },
  {
    capability: 'Rider verification',
    individual: 'ID check & guarantors',
    fleet: 'Centralized checks across all riders',
  },
  {
    capability: 'Document expiry tracking',
    individual: 'Single profile checks',
    fleet: 'Centralized fleet compliance view',
  },
  {
    capability: 'Handover custody proof',
    individual: 'Included on every trip',
    fleet: 'Included on every trip',
  },
  {
    capability: 'Approval & suspension audit logs',
    individual: 'Account-level record',
    fleet: 'Operations-grade review trail',
  },
];

export const RIDER_REQUIREMENTS = [
  {
    step: '01',
    title: 'Valid government ID (including NIN)',
    detail: 'Identity verification matching your rider account name before approval.',
  },
  {
    step: '02',
    title: 'At least one verifiable guarantor',
    detail: 'One guarantor name and phone number is required; a second guarantor is optional.',
  },
  {
    step: '03',
    title: 'Vehicle papers (motorized vehicles)',
    detail: 'Motorcycles, vans, and trucks require plate number, roadworthiness, and insurance. Bicycles are exempt from plate and insurance papers.',
  },
  {
    step: '04',
    title: 'Delivery box inspection',
    detail: 'Dispatch bike boxes are checked and logged by Senddly Operations.',
  },
  {
    step: '05',
    title: 'Matched bank payout account',
    detail: 'Withdraw earnings directly to a verified Nigerian bank account matching your profile.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How does upfront pricing work on Senddly?',
    answer:
      'You enter pickup and drop-off addresses, pick Bike, Van, or Truck, and review rider offers showing the exact Naira fare and distance before confirming dispatch.',
  },
  {
    question: 'How is delivery handover confirmed?',
    answer:
      'A rider cannot mark a shipment complete until the recipient confirms receipt with the trip handover code (PIN), protecting senders, recipients, and riders from disputed drop-offs.',
  },
  {
    question: 'How are riders and vehicles verified?',
    answer:
      'Every rider passes operations review covering government identity checks, guarantor details, vehicle documentation, and delivery box inspection before going online.',
  },
  {
    question: 'Can I manage multiple bikes, vans, or trucks?',
    answer:
      'Yes. Choose the Fleet option when creating your Senddly account to prepare multiple vehicles and riders for centralized review.',
  },
  {
    question: 'Which navigation apps can riders use?',
    answer:
      'During active trips, riders can hand off directions straight to Google Maps, Waze, or Apple Maps (on iOS) according to their saved preference.',
  },
];

export const AUTH_ROLE_META: Record<
  ActionMode,
  {
    label: string;
    shortLabel: string;
    headline: string;
    subcopy: string;
    points: string[];
    nextSteps: string[];
  }
> = {
  send: {
    label: 'Sender',
    shortLabel: 'Send',
    headline: 'Ship across town with upfront fares.',
    subcopy:
      'Create your Senddly sender account to coordinate pickups, compare verified rider offers, and close every delivery with confirmed recipient sign-off.',
    points: [
      'Upfront Naira quotes before dispatch',
      'Direct in-app chat for gate instructions',
      'Confirmed proof of every handover',
    ],
    nextSteps: [
      'Confirm your email verification code if prompted.',
      'Sign into the Senddly mobile app (Android / iOS) with the same email and password.',
      'Pick a city corridor and book your first Bike, Van, or Truck shipment.',
    ],
  },
  deliver: {
    label: 'Rider',
    shortLabel: 'Deliver',
    headline: 'Deliver on your routes with clear records.',
    subcopy:
      'Open a Senddly courier account to complete onboarding verification, submit vehicle papers, and receive approved dispatch jobs.',
    points: [
      'One-tap Google Maps, Waze, or Apple Maps handoff',
      'Per-trip chat tied cleanly to the order ID',
      'Verified bank payouts matched to your profile',
    ],
    nextSteps: [
      'Verify your email with the 6-digit code sent to your inbox.',
      'Open the Senddly mobile app to complete identity, guarantor, and vehicle checks.',
      'Once Senddly Operations approves your profile, go online to accept trips.',
    ],
  },
  fleet: {
    label: 'Fleet operator',
    shortLabel: 'Fleet',
    headline: 'Centralize every bike, van, truck & rider.',
    subcopy:
      'Create your commercial operator account to prepare multi-vehicle onboarding, rider screening, and compliance records across active cities.',
    points: [
      'Multiple bikes, vans, and trucks under one hub',
      'Expiry checks for insurance and roadworthiness',
      'Audited rider approvals and status history',
    ],
    nextSteps: [
      'Verify your business email via the 6-digit code sent to your inbox.',
      'Prepare your vehicle plate list, insurance copies, and active rider contacts.',
      'Senddly Operations will align your vehicles and riders before dispatch goes live.',
    ],
  },
};
