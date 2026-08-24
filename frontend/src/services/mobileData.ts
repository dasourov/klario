import { Category, KlarioDocument, ActionItem } from '../lib/types';

export const categoriesData: Category[] = [
  { id: 'government', label: 'Government', description: 'Official letters, registration, municipal notices', count: 4 },
  { id: 'immigration', label: 'Immigration', description: 'Residence permits, visa, naturalization', count: 3 },
  { id: 'housing', label: 'Housing', description: 'Lease contracts, utility bills, landlord notices', count: 5 },
  { id: 'insurance', label: 'Insurance', description: 'Health, liability, car & home policy documents', count: 6 },
  { id: 'banking', label: 'Banking & Tax', description: 'Bank statements, tax returns, SEPA mandates', count: 4 },
  { id: 'employment', label: 'Employment', description: 'Work contracts, payslips, pension notices', count: 3 },
];

export const documentsData: KlarioDocument[] = [
  {
    id: 'doc-1',
    title: 'Anmeldung Bestätigung (Residence Registration)',
    sender: 'Kreisverwaltungsreferat München',
    category: 'government',
    status: 'completed',
    priority: 'medium',
    receivedAt: '2026-08-01T10:00:00Z',
    pages: 2,
    language: 'de',
    originalText: `BESTÄTIGUNG ÜBER DIE ANMELDUNG EINER WOHNUNG\n\nHerr Shishir Sharma, geboren am 15.04.1995, wurde unter der Adresse Leopoldstraße 42, 80802 München am 01.08.2026 als Hauptwohnsitz angemeldet.\n\nAktenzeichen: KVR-2026-89412`,
    translatedText: `CONFIRMATION OF RESIDENCE REGISTRATION\n\nMr. Shishir Sharma, born on April 15, 1995, has been registered at Leopoldstraße 42, 80802 Munich on August 1, 2026 as primary residence.\n\nFile reference: KVR-2026-89412`,
    insights: {
      summary: 'Official confirmation that your primary residence registration at KVR Munich was completed successfully.',
      important: [
        { label: 'Registered Address', value: 'Leopoldstraße 42, 80802 München' },
        { label: 'Registration Date', value: '01.08.2026' },
        { label: 'File Reference', value: 'KVR-2026-89412' }
      ],
      nextSteps: [
        'Keep this original paper stored safely.',
        'Submit a copy to your bank and health insurance provider.'
      ]
    },
    protectedFields: [
      { label: 'Tax ID (IdNr)', masked: '•• ••• ••• •••' },
      { label: 'Passport No.', masked: '•••••••••' }
    ]
  },
  {
    id: 'doc-2',
    title: 'Aufenthaltstitel Extension Action Notice',
    sender: 'Ausländerbehörde München',
    category: 'immigration',
    status: 'action_required',
    priority: 'high',
    deadline: '2026-08-25T23:59:59Z',
    receivedAt: '2026-08-08T09:30:00Z',
    pages: 3,
    language: 'de',
    originalText: `AUFFORDERUNG ZUR MITWIRKUNG\n\nIhr Aufenthaltstitel läuft am 30.09.2026 ab. Bitte reichen Sie folgende Unterlagen bis zum 25.08.2026 ein:\n1. Aktuelle Gehaltsnachweise (letzte 3 Monate)\n2. Mietvertrag und Mietbescheinigung\n3. Krankenversicherungsnachweis`,
    translatedText: `REQUEST FOR COOPERATION\n\nYour residence permit expires on September 30, 2026. Please submit the following documents by August 25, 2026:\n1. Current payslips (last 3 months)\n2. Rental contract and landlord confirmation\n3. Health insurance certificate`,
    insights: {
      summary: 'Urgent notice from Ausländerbehörde requesting documents for your visa extension before August 25.',
      important: [
        { label: 'Action Deadline', value: '25.08.2026' },
        { label: 'Permit Expiry Date', value: '30.09.2026' },
        { label: 'Department', value: 'Referat KVR-II/31' }
      ],
      nextSteps: [
        'Upload 3 recent payslips to the portal.',
        'Obtain signed Wohnungsgeberbestätigung from landlord.',
        'Book online appointment confirmation.'
      ]
    },
    protectedFields: [
      { label: 'Visa File Number', masked: '••••••••••' }
    ]
  },
  {
    id: 'doc-3',
    title: 'Nebenkostenabrechnung 2025 (Utility Settlement)',
    sender: 'SüdHaus Immobilien GmbH',
    category: 'housing',
    status: 'waiting',
    priority: 'medium',
    deadline: '2026-08-31T23:59:59Z',
    receivedAt: '2026-08-05T14:15:00Z',
    pages: 4,
    language: 'de',
    originalText: `NEBENKOSTENABRECHNUNG 2025\n\nObjekt: Leopoldstraße 42, Whg. 14\nGuthaben zugunsten des Mieters: € 142.50\n\nDas Guthaben wird bis zum 31.08.2026 auf Ihr bekanntes Bankkonto überwiesen.`,
    translatedText: `UTILITY STATEMENT 2025\n\nProperty: Leopoldstraße 42, Apt. 14\nCredit balance in favor of tenant: € 142.50\n\nThe credit will be transferred to your registered bank account by August 31, 2026.`,
    insights: {
      summary: 'Annual utility statement showing a reimbursement credit of €142.50 owed to you.',
      important: [
        { label: 'Reimbursement Amount', value: '€ 142.50' },
        { label: 'Expected Payout Date', value: '31.08.2026' }
      ],
      nextSteps: [
        'Verify your IBAN on file with property manager.',
        'Check bank account after Aug 31 for credit.'
      ]
    },
    protectedFields: [
      { label: 'Bank IBAN', masked: 'DE89 •••• •••• •••• 1482' }
    ]
  },
  {
    id: 'doc-4',
    title: 'Techniker Krankenkasse Policy Update',
    sender: 'Techniker Krankenkasse (TK)',
    category: 'insurance',
    status: 'informational',
    priority: 'low',
    receivedAt: '2026-08-02T11:20:00Z',
    pages: 1,
    language: 'de',
    originalText: `INFORMATION ZUR MITGLIEDSCHAFT\n\nIhr Zusatzbeitrag bleibt unverändert bei 1,2%. Sie finden Ihren digitalen Versicherungsschein in der TK-App.`,
    translatedText: `MEMBERSHIP INFORMATION\n\nYour additional contribution rate remains unchanged at 1.2%. You can find your digital insurance card in the TK app.`,
    insights: {
      summary: 'Annual notification confirming no change in health insurance rates for 2026.',
      important: [
        { label: 'Contribution Rate', value: '1.2%' },
        { label: 'Insurance Provider', value: 'Techniker Krankenkasse' }
      ],
      nextSteps: [
        'No immediate action required.'
      ]
    },
    protectedFields: [
      { label: 'Health Insurance ID', masked: 'K•••••••••' }
    ]
  }
];

export const actionsData: ActionItem[] = [
  {
    id: 'act-1',
    documentId: 'doc-2',
    documentTitle: 'Aufenthaltstitel Extension Notice',
    title: 'Upload 3 recent payslips to Ausländerbehörde portal',
    dueDate: '2026-08-25T23:59:59Z',
    priority: 'high',
    completed: false
  },
  {
    id: 'act-2',
    documentId: 'doc-2',
    documentTitle: 'Aufenthaltstitel Extension Notice',
    title: 'Request signed Wohnungsgeberbestätigung from landlord',
    dueDate: '2026-08-22T18:00:00Z',
    priority: 'high',
    completed: false
  },
  {
    id: 'act-3',
    documentId: 'doc-3',
    documentTitle: 'Nebenkostenabrechnung 2025',
    title: 'Verify bank IBAN for €142.50 utility refund',
    dueDate: '2026-08-30T12:00:00Z',
    priority: 'medium',
    completed: true
  },
  {
    id: 'act-4',
    documentId: 'doc-1',
    documentTitle: 'Anmeldung Bestätigung',
    title: 'Send copy of registration to TK Health Insurance',
    dueDate: '2026-08-15T12:00:00Z',
    priority: 'low',
    completed: true
  }
];
