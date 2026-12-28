export type ActionMode = 'send' | 'deliver' | 'fleet';
export type ShipmentStatus = 'DELIVERED' | 'CANCELLED';
export type VehicleKind = 'BIKE' | 'VAN' | 'TRUCK';

export interface RoleTrack {
  id: ActionMode;
  tabLabel: string;
  kicker: string;
  title: string;
  summary: string;
  ctaLabel: string;
  steps: Array<{
    number: string;
    title: string;
    detail: string;
  }>;
  highlights: string[];
}

export interface VehicleSpec {
  id: VehicleKind;
  name: string;
  subtitle: string;
  payload: string;
  bestFor: string;
  dispatchScope: string;
}

export interface SampleShipment {
  id: string;
  reference: string;
  recipient: string;
  phone: string;
  address: string;
  vehicle: VehicleKind;
  distanceKm: string;
  timeAgo: string;
  fareNaira: number;
  status: ShipmentStatus;
}

export interface ChatMessage {
  id: string;
  sender: 'rider' | 'sender' | 'system';
  text: string;
  timestamp?: string;
  read?: boolean;
}

export interface CityCoverage {
  code: string;
  name: string;
  corridors: string;
  availability: string;
}

export const ROLE_TRACKS: RoleTrack[] = [
  {
    id: 'send',
    tabLabel: 'Send a package',
    kicker: 'PERSONAL & ONLINE ORDERS',
    title: 'Clear fares before dispatch, verified handover at the gate.',
    summary:
      'Enter pickup and drop-off addresses, pick the right vehicle class, compare upfront rider offers, and track every trip until the 4-digit delivery PIN matches.',
    ctaLabel: 'Send a package',
    steps: [
      {
        number: '01',
        title: 'Set route and vehicle size',
        detail: 'Select Bike, Van, or Truck with fast local address search built for Nigerian streets and estates.',
      },
      {
        number: '02',
        title: 'Accept an upfront rider offer',
        detail: 'See clear Naira pricing and verified rider details before confirming dispatch.',
      },
      {
        number: '03',
        title: 'Coordinate and verify handover',
        detail: 'Message your rider in-app and release delivery completion only with the recipient PIN.',
      },
    ],
    highlights: [
      'Upfront Naira quotes with no surprise detours',
      'Direct in-app chat for gate passes and estate instructions',
      'Complete shipment ledger with tracking references',
    ],
  },
  {
    id: 'deliver',
    tabLabel: 'Deliver & earn',
    kicker: 'INDEPENDENT COURIERS',
    title: 'Register your bike, van, or truck and earn on every verified trip.',
    summary:
      'Submit identity and vehicle documentation once for fast operations review. Accept jobs that fit your route, navigate in your preferred map app, and receive reliable payouts.',
    ctaLabel: 'Apply as a rider',
    steps: [
      {
        number: '01',
        title: 'Complete KYC verification',
        detail: 'Upload NIN details, guarantor contacts, and vehicle papers from your phone.',
      },
      {
        number: '02',
        title: 'Get approved by Senddly Ops',
        detail: 'Our review desk verifies every rider and vehicle before trips open on your account.',
      },
      {
        number: '03',
        title: 'Go online and withdraw earnings',
        detail: 'Manage active deliveries, confirm PIN handovers, and track verified payouts directly.',
      },
    ],
    highlights: [
      'One-tap navigation handoff to Google Maps, Waze, or Apple Maps',
      'Structured pickup and drop-off chat tied to each job ID',
      'Transparent trip history and matched bank payout accounts',
    ],
  },
  {
    id: 'fleet',
    tabLabel: 'Manage a fleet',
    kicker: 'LOGISTICS OPERATORS & BRANDS',
    title: 'Run multiple bikes, vans, trucks, and verified riders from one account.',
    summary:
      'Built for delivery partners and high-volume merchants operating across Lagos, Abuja, and Port Harcourt with strict document tracking and centralized oversight.',
    ctaLabel: 'Register a fleet',
    steps: [
      {
        number: '01',
        title: 'Onboard vehicles and tags',
        detail: 'Track plate numbers, roadworthiness dates, insurance validity, and box inspections.',
      },
      {
        number: '02',
        title: 'Assign vetted couriers',
        detail: 'Keep every active bike, van, and truck matched to an approved rider profile.',
      },
      {
        number: '03',
        title: 'Monitor completed volume',
        detail: 'Review trip statuses, on-time rates, and handover audit logs without spreadsheets.',
      },
    ],
    highlights: [
      'Document expiry checks built into every vehicle profile',
      'Audit trail for every rider approval and status decision',
      'Consistent brand experience for your commercial deliveries',
    ],
  },
];

export const VEHICLE_SPECS: VehicleSpec[] = [
  {
    id: 'BIKE',
    name: 'Bike',
    subtitle: 'Documents & small parcels',
    payload: 'Up to 15 kg',
    bestFor: 'Envelopes, food orders, retail bags, keys, and pharmacy drops.',
    dispatchScope: 'Fastest point-to-point urban dispatch',
  },
  {
    id: 'VAN',
    name: 'Van',
    subtitle: 'Boxes & fragile items',
    payload: 'Up to 600 kg',
    bestFor: 'Multiple cartons, electronics, event supplies, and delicate stock.',
    dispatchScope: 'Enclosed protection across city zones',
  },
  {
    id: 'TRUCK',
    name: 'Truck',
    subtitle: 'Bulk & heavy loads',
    payload: 'Multi-ton capacity',
    bestFor: 'Warehouse restocks, furniture, appliances, and palletized freight.',
    dispatchScope: 'Scheduled commercial & interstate hauls',
  },
];

export const SAMPLE_SHIPMENTS: SampleShipment[] = [
  {
    id: 's1',
    reference: 'RYD-329553',
    recipient: 'Hope',
    phone: '+234 800 000 0142',
    address: 'Lekki-Epe Expressway, Lagos',
    vehicle: 'BIKE',
    distanceKm: '19 km',
    timeAgo: '5h ago',
    fareNaira: 2700,
    status: 'CANCELLED',
  },
  {
    id: 's2',
    reference: 'RYD-807048',
    recipient: 'Tomilola',
    phone: '+234 800 000 0287',
    address: 'Admiralty Way, Lekki Phase 1, Lagos',
    vehicle: 'BIKE',
    distanceKm: '12.5 km',
    timeAgo: '21h ago',
    fareNaira: 2150,
    status: 'DELIVERED',
  },
  {
    id: 's3',
    reference: 'RYD-123285',
    recipient: 'Tomi',
    phone: '+234 800 000 0319',
    address: 'Adeola Odeku, Victoria Island, Lagos',
    vehicle: 'BIKE',
    distanceKm: '14.2 km',
    timeAgo: 'Yesterday',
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
    id: 'm-1',
    sender: 'rider',
    text: 'Hello',
    timestamp: '12:26 AM',
  },
  {
    id: 'm-2',
    sender: 'sender',
    text: 'I am waiting',
    timestamp: '12:26 AM',
    read: true,
  },
];

export const QUICK_REPLIES: string[] = [
  'Coming down now',
  'Use the main entrance',
  'Leave with gate security',
];

export const CITY_COVERAGE: CityCoverage[] = [
  {
    code: 'LOS',
    name: 'Lagos',
    corridors: 'Victoria Island, Ikoyi, Lekki, Ikeja, Yaba, Surulere, Ajah',
    availability: 'Active dispatch hub',
  },
  {
    code: 'ABV',
    name: 'Abuja',
    corridors: 'Wuse, Maitama, Garki, Gwarinpa, Jabi, Asokoro',
    availability: 'Active dispatch hub',
  },
  {
    code: 'PHC',
    name: 'Port Harcourt',
    corridors: 'GRA Phases 1-3, Trans Amadi, Rumuokwuta, Peter Odili Road',
    availability: 'Active dispatch hub',
  },
];

export const FLEET_CAPABILITIES: string[] = [
  'Multi-vehicle registration covering bikes, vans, and trucks',
  'Mandatory NIN, guarantor, and vehicle document verification',
  'Real-time expiry tracking for roadworthiness and insurance',
  'Centralized review logs for every courier approval or suspension',
];
