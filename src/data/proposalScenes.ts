export interface PacketStage {
  id: string;
  label: string;
  shortLabel: string;
}

export const PACKET_STAGES: PacketStage[] = [
  { id: 'erp', label: 'Local ERP / Excel', shortLabel: 'Source' },
  { id: 'sync', label: 'Auto Scrape & Sync', shortLabel: 'Sync' },
  { id: 'db', label: 'Reporting DB', shortLabel: 'Server' },
  { id: 'dashboard', label: 'Dashboards', shortLabel: 'Views' },
  { id: 'alert', label: 'Mail, Bot & Alerts', shortLabel: 'Automate' },
  { id: 'decision', label: 'Action', shortLabel: 'Action' },
];

export interface SceneMeta {
  number: string;
  id: string;
  title: string;
  packetStageIndex: number;
  built: boolean;
  technicalSummary: string;
  technicalPoints: string[];
}

export const PROPOSAL_SCENES: SceneMeta[] = [
  {
    number: '01',
    id: 'scene-01',
    title: 'Auto Workflow',
    packetStageIndex: 0,
    built: true,
    technicalSummary:
      'Automated local pipeline scrapes ERP/Excel records on schedule into a clean reporting database powering dashboards and alerts.',
    technicalPoints: [
      'Zero changes to existing accounting ERP or billing screens',
      'Scheduled pull sync normalizes orders, plots, stock, and receipts',
      'Runs locally on your office server or private cloud',
    ],
  },
  {
    number: '02',
    id: 'scene-02',
    title: 'ERP Wrapper',
    packetStageIndex: 1,
    built: true,
    technicalSummary:
      'One-way read-only wrapper layer supporting both Manufacturing (SO to Delivery Challan) and Real Estate (Plots to Collections).',
    technicalPoints: [
      'Connects via read-only SQL/ODBC view or scheduled Tally XML export',
      'Dedicated wrappers for Manufacturing and Real Estate workflows',
      'Zero write-back risk to accounting ledgers',
    ],
  },
  {
    number: '03',
    id: 'scene-03',
    title: 'In-House Server',
    packetStageIndex: 2,
    built: true,
    technicalSummary:
      'Single containerized office server runs auto-scrape, PostgreSQL reporting DB, live dashboards, and rule-based alerting.',
    technicalPoints: [
      'Four isolated Docker services inside your office LAN',
      'Encrypted local volumes — data stays inside premises',
      'Accessible over office Wi-Fi or private VPN',
    ],
  },
  {
    number: '04',
    id: 'scene-04',
    title: 'Manufacturing · SO to Challan',
    packetStageIndex: 3,
    built: true,
    technicalSummary:
      'Tracks every Manufacturing Sales Order across Raw Material stock, Production batching, QC checks, Packing, and Delivery Challan issue.',
    technicalPoints: [
      'Links Sales Orders directly to BOM raw-material availability',
      'Flags low-stock bins, machine downtime, and QC rejections live',
      'Tracks pending dispatches through final Delivery Challan & Invoice',
    ],
  },
  {
    number: '05',
    id: 'scene-05',
    title: 'Real Estate · Plot Map',
    packetStageIndex: 3,
    built: true,
    technicalSummary:
      'Plot master state machine maps booking vouchers and site hold logs into Available, Hold, Booked, and Registered.',
    technicalPoints: [
      'Prevents double-holding across sales teams',
      'Auto-tracks hold expiry timers',
      'Interactive SVG layout bound to local inventory table',
    ],
  },
  {
    number: '06',
    id: 'scene-06',
    title: 'Real Estate · Collections',
    packetStageIndex: 3,
    built: true,
    technicalSummary:
      'Joins enquiry logs with ERP receipt vouchers to calculate live instalment milestones and overdue ageing automatically.',
    technicalPoints: [
      'Automated ageing buckets (Due soon, 7d, 15d+ overdue)',
      'Zero manual Excel VLOOKUP reconciliation',
      'Instant executive funnel from inquiry to receipt',
    ],
  },
  {
    number: '07',
    id: 'scene-07',
    title: 'Projects & Redevelopment',
    packetStageIndex: 3,
    built: true,
    technicalSummary:
      'Tracks construction milestones, member consent percentages, transit-rent payout calendars, and statutory document readiness.',
    technicalPoints: [
      'Tracks member consents per wing/society',
      'Automated reminders ahead of monthly transit rent dates',
      'Monitors IOD, CC, DA, and RERA document states',
    ],
  },
  {
    number: '08',
    id: 'scene-08',
    title: 'Excel & Apps Script Mail',
    packetStageIndex: 4,
    built: true,
    technicalSummary:
      'Google Apps Script & Excel automation parses daily workbooks, formats clean HTML/PDF summaries, and sends scheduled emails automatically.',
    technicalPoints: [
      'Time-driven Apps Script triggers (e.g., 08:30 AM daily / weekly)',
      'Auto-builds summary tables & PDF attachments from raw Excel/Sheets',
      'Sends personalized dispatch, stock, and overdue emails with audit logs',
    ],
  },
  {
    number: '09',
    id: 'scene-09',
    title: 'Operations Chatbot',
    packetStageIndex: 4,
    built: true,
    technicalSummary:
      'Role-authenticated WhatsApp & web chatbot answers instant operational queries directly from your synced ERP or Excel store.',
    technicalPoints: [
      'Natural quick queries: SO status, Delivery Challan, free plots, overdue dues',
      'Strict role permissions — staff only query approved data',
      'Zero hallucination: deterministic SQL/Sheet lookups with source IDs',
    ],
  },
  {
    number: '10',
    id: 'scene-10',
    title: 'Automated Alerts',
    packetStageIndex: 4,
    built: true,
    technicalSummary:
      'Deterministic rule engine evaluates thresholds and sends closed-loop WhatsApp/email alerts that clear automatically when resolved.',
    technicalPoints: [
      'Rules for low stock, pending challans, overdue instalments, and hold expiry',
      'Routes alerts directly to responsible department owners',
      'Auto-clears status to green once ERP sync confirms action',
    ],
  },
  {
    number: '11',
    id: 'scene-11',
    title: 'Safety & Backups',
    packetStageIndex: 5,
    built: true,
    technicalSummary:
      'Role-based logins, encrypted VPN remote access, nightly automated backups, and monthly verified restore drills.',
    technicalPoints: [
      'Department-level RBAC access permissions',
      'WireGuard/Tailscale encrypted office VPN',
      'Automated nightly encrypted backups + monthly restore test',
    ],
  },
  {
    number: '12',
    id: 'scene-12',
    title: '4-Week Delivery',
    packetStageIndex: 5,
    built: true,
    technicalSummary:
      'Rapid 4-week sprint rollout with weekly live demos, parallel validation against office records, and clean sign-off gates.',
    technicalPoints: [
      'Week 1 live sync or cloud staging with zero operational disruption',
      'Weekly department validation against real office figures',
      'Full team walkthrough, documentation, and backup drills by Week 4',
    ],
  },
  {
    number: '13',
    id: 'scene-13',
    title: 'Start a Discussion',
    packetStageIndex: 5,
    built: true,
    technicalSummary:
      'One-hour discovery session to inspect your ERP, Excel files, server setup, and top daily operational bottlenecks.',
    technicalPoints: [
      'Review existing ERP exports or Excel reporting templates',
      'Pick fastest high-impact automation (Wrapper, Mail, or Bot)',
      'Define clear milestone plan before writing production code',
    ],
  },
];

export const WEB_CLOUD_SCENE: SceneMeta = {
  number: '14',
  id: 'scene-web-cloud',
  title: 'Web Dev & Cloud Hosting',
  packetStageIndex: 3,
  built: true,
  technicalSummary:
    'Custom responsive websites, customer portals, and business web apps deployed on managed cloud infrastructure with auto-SSL, global CDN, and daily backups.',
  technicalPoints: [
    'Tailored for manufacturing, real estate, retail, healthcare, logistics, and service businesses',
    'Managed cloud hosting (Cloud Run / AWS / GCP / Cloudflare) with HTTPS SSL & CI/CD',
    'Lead forms, portals, and catalogs wired directly to your CRM, Sheets, or ERP',
  ],
};

export const CUSTOM_AUTO_SCENE: SceneMeta = {
  number: '15',
  id: 'scene-custom-automation',
  title: 'Custom Automation',
  packetStageIndex: 4,
  built: true,
  technicalSummary:
    'End-to-end tailored business automations engineered after studying your exact workflows, registers, approvals, and operational rules.',
  technicalPoints: [
    'Built around how your business already operates — zero forced software replacement',
    'Connects Tally/ERP, Excel/Sheets, email, WhatsApp, PDF generation & approvals',
    'Delivered cleanly in 4-week iterative sprints with team sign-off at every step',
  ],
};

export const PROPERTY_SELLER_SCENE: SceneMeta = {
  number: '05',
  id: 'scene-property-seller',
  title: 'Property & Building Seller Flow',
  packetStageIndex: 3,
  built: true,
  technicalSummary:
    'Read-only ERP Wrapper automates building & flat sales from enquiry and live tower unit-locking to cost sheets, slab demand letters, RERA/NOC tracking, and no-dues key handover.',
  technicalPoints: [
    'Read-only ERP sync reads unit master, rate cards, and receipt vouchers every 5 mins',
    'Auto-generates Cost Sheets, Allotment Letters, Slab Demand PDFs & No-Dues certificates',
    'Prevents double-booking with timed unit holds + WhatsApp/Email payment reminders',
  ],
};
