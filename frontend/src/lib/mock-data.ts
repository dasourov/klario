import type { ActionItem, Category, CategoryId, KlarioDocument } from "./types";

export const CATEGORIES: Category[] = [
  {
    id: "government",
    label: "Government",
    description: "Bürgeramt, Anmeldung, official notices",
    count: 6,
  },
  {
    id: "immigration",
    label: "Immigration",
    description: "Ausländerbehörde, visa and residence",
    count: 4,
  },
  {
    id: "education",
    label: "Education",
    description: "University, enrolment, certificates",
    count: 5,
  },
  { id: "housing", label: "Housing", description: "Rental contracts, landlord letters", count: 3 },
  { id: "insurance", label: "Insurance", description: "Health, liability, travel cover", count: 4 },
  {
    id: "banking",
    label: "Banking",
    description: "Accounts, blocked account, statements",
    count: 2,
  },
  {
    id: "employment",
    label: "Employment",
    description: "Contracts, payslips, working hours",
    count: 2,
  },
  { id: "tax", label: "Tax", description: "Finanzamt, tax ID, declarations", count: 1 },
  {
    id: "telecom",
    label: "Telecommunications",
    description: "Internet, mobile, broadcasting fee",
    count: 3,
  },
  { id: "other", label: "Other", description: "Everything not yet classified", count: 2 },
];

export const CATEGORY_LABEL: Record<CategoryId, string> = CATEGORIES.reduce(
  (acc, c) => ({ ...acc, [c.id]: c.label }),
  {} as Record<CategoryId, string>,
);

export const DOCUMENTS: KlarioDocument[] = [
  {
    id: "doc-residence-permit",
    title: "Residence Permit — Additional Documents",
    sender: "Ausländerbehörde München",
    category: "immigration",
    status: "action_required",
    priority: "high",
    receivedAt: "2026-08-12",
    deadline: "2026-08-21",
    pages: 2,
    language: "de",
    originalText: `Sehr geehrte Damen und Herren,

im Rahmen Ihres Antrags auf Erteilung einer Aufenthaltserlaubnis zum Zweck des Studiums (§ 16b AufenthG) benötigen wir von Ihnen weitere Unterlagen.

Bitte legen Sie bis spätestens 21.08.2026 folgende Dokumente vor:
1. Aktuelle Immatrikulationsbescheinigung der Hochschule
2. Nachweis über die Sicherung des Lebensunterhalts
3. Gültiger Reisepass im Original

Ihr Termin: 25.08.2026, 09:30 Uhr, Ausländerbehörde München, Raum 214.
Aktenzeichen: ABH-2026-114-472

Sollten die Unterlagen nicht fristgerecht eingehen, kann der Antrag nicht weiter bearbeitet werden.

Mit freundlichen Grüßen
Ausländerbehörde München`,
    translatedText: `Dear Sir or Madam,

As part of your application for a residence permit for the purpose of study (Section 16b of the Residence Act), we require further documents from you.

Please submit the following documents by 21 August 2026 at the latest:
1. Current certificate of enrolment from your university
2. Proof of secured means of subsistence
3. Valid passport (original)

Your appointment: 25 August 2026, 09:30, Munich Immigration Office, room 214.
Reference number: ABH-2026-114-472

If the documents are not received on time, the application cannot be processed further.

Yours sincerely,
Munich Immigration Office`,
    insights: {
      summary:
        "This letter concerns your residence permit application. The immigration office needs three additional documents before your appointment, otherwise your application will be paused.",
      important: [
        { label: "Appointment date", value: "25 August 2026, 09:30 — Room 214" },
        { label: "Deadline", value: "21 August 2026" },
        { label: "Required documents", value: "Enrolment certificate, proof of funds, passport" },
        { label: "Reference number", value: "ABH-2026-114-472" },
      ],
      nextSteps: [
        "Prepare your enrolment certificate",
        "Bring your passport",
        "Attend the appointment",
      ],
    },
    protectedFields: [
      { label: "Name", masked: "•••••••••" },
      { label: "ID number", masked: "••••••472" },
      { label: "Address", masked: "•••••••••" },
    ],
  },
  {
    id: "doc-health-insurance",
    title: "Health Insurance — Missing Enrolment Proof",
    sender: "Techniker Krankenkasse",
    category: "insurance",
    status: "waiting",
    priority: "medium",
    receivedAt: "2026-08-09",
    deadline: "2026-08-27",
    pages: 1,
    language: "de",
    originalText: `Sehr geehrte Versicherte, sehr geehrter Versicherter,

für die Fortführung Ihrer studentischen Krankenversicherung benötigen wir eine aktuelle Immatrikulationsbescheinigung für das Wintersemester 2026/2027.

Bitte senden Sie das Dokument bis zum 27.08.2026 über die TK-App oder per Post.

Versichertennummer: A123456789

Mit freundlichen Grüßen
Techniker Krankenkasse`,
    translatedText: `Dear insured member,

To continue your student health insurance we require a current certificate of enrolment for the winter semester 2026/2027.

Please send the document by 27 August 2026 via the TK app or by post.

Insurance number: A123456789

Yours sincerely,
Techniker Krankenkasse`,
    insights: {
      summary:
        "Your health insurer needs proof that you are still enrolled as a student. Without it, your student rate may end.",
      important: [
        { label: "Deadline", value: "27 August 2026" },
        {
          label: "Required documents",
          value: "Certificate of enrolment (winter semester 2026/27)",
        },
        { label: "Submission channel", value: "TK app or postal mail" },
      ],
      nextSteps: [
        "Download your enrolment certificate from the university portal",
        "Upload it in the TK app",
        "Keep the confirmation receipt",
      ],
    },
    protectedFields: [
      { label: "Name", masked: "•••••••••" },
      { label: "Insurance number", masked: "•••••••789" },
      { label: "Address", masked: "•••••••••" },
    ],
  },
  {
    id: "doc-university",
    title: "Enrolment Confirmation — Winter Semester",
    sender: "Technische Universität München",
    category: "education",
    status: "completed",
    receivedAt: "2026-08-04",
    pages: 1,
    language: "de",
    originalText: `Sehr geehrte Studierende,

hiermit bestätigen wir Ihre Immatrikulation im Studiengang M.Sc. Informatik für das Wintersemester 2026/2027.

Matrikelnummer: 03721456

Mit freundlichen Grüßen
Technische Universität München`,
    translatedText: `Dear student,

We hereby confirm your enrolment in the M.Sc. Computer Science programme for the winter semester 2026/2027.

Student number: 03721456

Yours sincerely,
Technical University of Munich`,
    insights: {
      summary:
        "This is your official proof of enrolment. Several other offices ask for exactly this document.",
      important: [
        { label: "Programme", value: "M.Sc. Computer Science" },
        { label: "Semester", value: "Winter 2026/2027" },
        { label: "Student number", value: "037•••56" },
      ],
      nextSteps: [
        "Keep a PDF copy for the immigration office",
        "Send a copy to your health insurer",
      ],
    },
    protectedFields: [
      { label: "Name", masked: "•••••••••" },
      { label: "Student number", masked: "•••••56" },
    ],
  },
  {
    id: "doc-rundfunk",
    title: "Broadcasting Fee — Registration Notice",
    sender: "ARD ZDF Deutschlandradio Beitragsservice",
    category: "telecom",
    status: "action_required",
    priority: "medium",
    receivedAt: "2026-08-06",
    deadline: "2026-09-01",
    pages: 2,
    language: "de",
    originalText: `Sehr geehrte Damen und Herren,

für Ihre Wohnung ist der Rundfunkbeitrag in Höhe von 18,36 EUR monatlich zu entrichten. Bitte teilen Sie uns mit, ob bereits ein Beitragskonto für Ihre Wohnung besteht.

Beitragsnummer: 471 992 883`,
    translatedText: `Dear Sir or Madam,

A broadcasting fee of EUR 18.36 per month is payable for your apartment. Please inform us whether a contribution account already exists for your address.

Contribution number: 471 992 883`,
    insights: {
      summary:
        "Every household in Germany pays a broadcasting fee. If a flatmate already pays it for your apartment, you only need to reply with their contribution number.",
      important: [
        { label: "Amount", value: "EUR 18.36 per month" },
        { label: "Deadline", value: "1 September 2026" },
        { label: "Contribution number", value: "471 992 883" },
      ],
      nextSteps: [
        "Ask your flatmates whether the fee is already paid",
        "Reply online with the existing contribution number, or register",
      ],
    },
    protectedFields: [
      { label: "Name", masked: "•••••••••" },
      { label: "Address", masked: "•••••••••" },
    ],
  },
  {
    id: "doc-landlord",
    title: "Annual Utility Cost Statement 2025",
    sender: "Hausverwaltung Lindner GmbH",
    category: "housing",
    status: "action_required",
    priority: "low",
    receivedAt: "2026-07-29",
    deadline: "2026-08-30",
    pages: 4,
    language: "de",
    originalText: `Betriebskostenabrechnung für den Zeitraum 01.01.2025 – 31.12.2025.

Nachzahlung: 214,80 EUR, fällig bis 30.08.2026.`,
    translatedText: `Utility cost statement for the period 1 January 2025 – 31 December 2025.

Additional payment due: EUR 214.80, payable by 30 August 2026.`,
    insights: {
      summary:
        "Your landlord calculated the yearly heating and utility costs. You owe an additional payment.",
      important: [
        { label: "Amount", value: "EUR 214.80" },
        { label: "Deadline", value: "30 August 2026" },
        { label: "Period", value: "1 Jan 2025 – 31 Dec 2025" },
      ],
      nextSteps: [
        "Check the meter readings against your own records",
        "Transfer the amount before the deadline",
      ],
    },
    protectedFields: [
      { label: "Name", masked: "•••••••••" },
      { label: "Address", masked: "•••••••••" },
      { label: "IBAN", masked: "••••••••••••1902" },
    ],
  },
  {
    id: "doc-bank",
    title: "Blocked Account — Monthly Payout Confirmation",
    sender: "Deutsche Bank",
    category: "banking",
    status: "informational",
    receivedAt: "2026-08-01",
    pages: 1,
    language: "de",
    originalText: `Ihre monatliche Auszahlung vom Sperrkonto in Höhe von 992,00 EUR wurde ausgeführt.`,
    translatedText: `Your monthly payout from the blocked account of EUR 992.00 has been executed.`,
    insights: {
      summary:
        "Routine confirmation that this month's blocked-account payout was transferred to your current account.",
      important: [
        { label: "Amount", value: "EUR 992.00" },
        { label: "Date", value: "1 August 2026" },
      ],
      nextSteps: ["No action needed — keep for your records"],
    },
    protectedFields: [
      { label: "Name", masked: "•••••••••" },
      { label: "IBAN", masked: "••••••••••••4471" },
    ],
  },
  {
    id: "doc-anmeldung",
    title: "Confirmation of Registration (Anmeldebestätigung)",
    sender: "Kreisverwaltungsreferat München",
    category: "government",
    status: "completed",
    receivedAt: "2026-07-18",
    pages: 1,
    language: "de",
    originalText: `Hiermit wird bestätigt, dass die Anmeldung der Hauptwohnung erfolgt ist.`,
    translatedText: `This confirms that the registration of your primary residence has been completed.`,
    insights: {
      summary:
        "Proof that you registered your address in Munich. Many offices, banks and insurers request this document.",
      important: [{ label: "Registered since", value: "18 July 2026" }],
      nextSteps: ["Store a scan — you will need it often"],
    },
    protectedFields: [
      { label: "Name", masked: "•••••••••" },
      { label: "Address", masked: "•••••••••" },
    ],
  },
  {
    id: "doc-tax-id",
    title: "Tax Identification Number Assigned",
    sender: "Bundeszentralamt für Steuern",
    category: "tax",
    status: "informational",
    receivedAt: "2026-07-25",
    pages: 1,
    language: "de",
    originalText: `Ihnen wurde die steuerliche Identifikationsnummer zugeteilt.`,
    translatedText: `A tax identification number has been assigned to you.`,
    insights: {
      summary:
        "Your permanent German tax ID. Your employer needs it before your first salary payment.",
      important: [{ label: "Tax ID", value: "••• ••• •• 472" }],
      nextSteps: ["Send the number to your employer's HR department"],
    },
    protectedFields: [
      { label: "Name", masked: "•••••••••" },
      { label: "Tax ID", masked: "••••••472" },
    ],
  },
];

export const ACTIONS: ActionItem[] = [
  {
    id: "act-1",
    documentId: "doc-residence-permit",
    documentTitle: "Residence Permit",
    title: "Submit enrolment certificate",
    dueDate: "2026-08-21",
    priority: "high",
    completed: false,
  },
  {
    id: "act-2",
    documentId: "doc-residence-permit",
    documentTitle: "Residence Permit",
    title: "Prepare proof of funds for appointment",
    dueDate: "2026-08-25",
    priority: "high",
    completed: false,
  },
  {
    id: "act-3",
    documentId: "doc-health-insurance",
    documentTitle: "Health Insurance",
    title: "Send requested document to TK",
    dueDate: "2026-08-27",
    priority: "medium",
    completed: false,
  },
  {
    id: "act-4",
    documentId: "doc-landlord",
    documentTitle: "Utility Cost Statement",
    title: "Pay additional utility costs (EUR 214.80)",
    dueDate: "2026-08-30",
    priority: "low",
    completed: false,
  },
  {
    id: "act-5",
    documentId: "doc-rundfunk",
    documentTitle: "Broadcasting Fee",
    title: "Reply with existing contribution number",
    dueDate: "2026-09-01",
    priority: "medium",
    completed: false,
  },
  {
    id: "act-6",
    documentId: "doc-anmeldung",
    documentTitle: "City Registration",
    title: "Register primary residence at the Bürgerbüro",
    dueDate: "2026-08-05",
    priority: "high",
    completed: false,
  },
  {
    id: "act-7",
    documentId: "doc-university",
    documentTitle: "Enrolment Confirmation",
    title: "Download enrolment certificate PDF",
    dueDate: "2026-08-06",
    priority: "medium",
    completed: true,
  },
  {
    id: "act-8",
    documentId: "doc-tax-id",
    documentTitle: "Tax ID",
    title: "Forward tax ID to employer",
    dueDate: "2026-07-30",
    priority: "low",
    completed: true,
  },
];
