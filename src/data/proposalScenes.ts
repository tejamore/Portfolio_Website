export interface PacketStage {
  id: string;
  label: string;
  shortLabel: string;
}

export const PACKET_STAGES: PacketStage[] = [
  { id: 'erp', label: 'Existing ERP', shortLabel: 'ERP' },
  { id: 'sync', label: 'Read-only sync', shortLabel: 'Sync' },
  { id: 'db', label: 'Reporting database', shortLabel: 'Database' },
  { id: 'dashboard', label: 'Dashboard', shortLabel: 'Dashboard' },
  { id: 'alert', label: 'Alert', shortLabel: 'Alert' },
  { id: 'decision', label: 'Decision', shortLabel: 'Decision' },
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
      'Read-only extraction layer unifies ERP vouchers, Excel sheets, and site updates into one local web interface.',
    technicalPoints: [
      'Zero changes to existing accounting ERP or billing screens',
      'Scheduled pull sync normalizes plot, payment, and project records',
      'Browser-based dashboard served over your office LAN or VPN',
    ],
  },
  {
    number: '02',
    id: 'scene-02',
    title: "Today's Questions",
    packetStageIndex: 0,
    built: true,
    technicalSummary:
      'Data currently sits fragmented across accounting ledgers, static spreadsheets, and separate site logs.',
    technicalPoints: [
      'Manual CSV exports create version conflicts across teams',
      'No automated join between plot status and instalment ledger',
      'Delays surface only during weekly or monthly review calls',
    ],
  },
  {
    number: '03',
    id: 'scene-03',
    title: 'The Solution',
    packetStageIndex: 1,
    built: true,
    technicalSummary:
      'One-way read-only connector extracts snapshots without write-back permissions on production ERP tables.',
    technicalPoints: [
      'Connects via read-only SQL/ODBC view or scheduled XML/API pull',
      'Zero ERP schema edits and zero accounting downtime',
      'Strict read-only service credentials isolated from finance logins',
    ],
  },
  {
    number: '04',
    id: 'scene-04',
    title: 'In-House Server & Sync',
    packetStageIndex: 2,
    built: true,
    technicalSummary:
      'Automated local worker scrapes/extracts read-only ERP snapshots on schedule into PostgreSQL inside your office LAN, feeding dashboards and alerts.',
    technicalPoints: [
      'Python/cron extraction job scrapes local ERP exports or ODBC views every 15 minutes',
      'Deduplicates and validates records before writing to local PostgreSQL reporting tables',
      'Runs in isolated Docker containers on your office server with encrypted local volumes',
    ],
  },
  {
    number: '05',
    id: 'scene-05',
    title: 'Plot Inventory',
    packetStageIndex: 3,
    built: true,
    technicalSummary:
      'Plot master state machine maps ERP booking vouchers and site hold logs into four mutually exclusive statuses.',
    technicalPoints: [
      'Automated status rules: Available, Hold (with expiry), Booked, Registered',
      'Eliminates double-holding across sales executives',
      'Interactive SVG layout bound directly to local plot inventory table',
    ],
  },
  {
    number: '06',
    id: 'scene-06',
    title: 'Sales & Collections',
    packetStageIndex: 3,
    built: true,
    technicalSummary:
      'Joins CRM/enquiry logs with ERP receipt vouchers to calculate live milestone ageing buckets automatically.',
    technicalPoints: [
      'Automated instalment schedule comparison against actual ERP receipts',
      'Ageing classification (Due soon, 7+ days, 15+ days overdue)',
      'Zero manual Excel VLOOKUP reconciliation for management reviews',
    ],
  },
  {
    number: '07',
    id: 'scene-07',
    title: 'Projects & Redevelopment',
    packetStageIndex: 3,
    built: true,
    technicalSummary:
      'Centralizes redevelopment project stages, member consent registries, transit-rent calendars, and statutory document checklists.',
    technicalPoints: [
      'Tracks member consent percentages and pending signatures per society',
      'Automated reminders ahead of monthly/quarterly transit-rent payout dates',
      'Flags missing or expiring approvals (IOD, CC, RERA, agreements)',
    ],
  },
  {
    number: '08',
    id: 'scene-08',
    title: 'Automation & Alert Story',
    packetStageIndex: 4,
    built: true,
    technicalSummary:
      'Deterministic rule engine scans the local reporting database on schedule and dispatches auditable alerts with closed-loop resolution.',
    technicalPoints: [
      'Rule worker evaluates overdue instalments, hold expiries, and rent dates every hour',
      'Dispatches structured messages via approved WhatsApp Business API or office SMTP',
      'Logs acknowledgement and automatically clears alert once ERP receipt syncs',
    ],
  },
  {
    number: '09',
    id: 'scene-09',
    title: 'Safety & Control',
    packetStageIndex: 5,
    built: true,
    technicalSummary:
      'Defense-in-depth operational hygiene engineered using Site Reliability practices for zero data leaks and proven recoverability.',
    technicalPoints: [
      'Role-based access control (Director, Sales, Accounts, Project Head)',
      'Remote access strictly via encrypted WireGuard/Tailscale office VPN',
      'Automated nightly encrypted pg_dump backups + monthly verified restore drill',
    ],
  },
  {
    number: '10',
    id: 'scene-10',
    title: '12-Week Roadmap',
    packetStageIndex: 5,
    built: true,
    technicalSummary:
      'Phased 12-week rollout with clear weekly deliverables, staging parallel runs, and management sign-off gates.',
    technicalPoints: [
      'Zero big-bang cutover; each dashboard module validated against live ERP numbers',
      'Week 11 dedicated to user acceptance testing and staff walkthroughs',
      'Full documentation and operational runbooks handed over at Week 12 go-live',
    ],
  },
  {
    number: '11',
    id: 'scene-11',
    title: 'Next Step',
    packetStageIndex: 5,
    built: true,
    technicalSummary:
      'One-hour technical & management discovery session to inspect ERP export format, office server specs, and priority KPIs.',
    technicalPoints: [
      'Verify ERP read-only export path (ODBC, SQL view, or Tally XML)',
      'Confirm existing office server or compact mini-PC hardware requirement',
      'Agree on the top 5 management questions for the first prototype',
    ],
  },
];
