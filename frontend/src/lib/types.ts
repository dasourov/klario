export type CategoryId =
  | "government"
  | "immigration"
  | "education"
  | "housing"
  | "insurance"
  | "banking"
  | "employment"
  | "tax"
  | "telecom"
  | "other";

export type DocumentStatus = "action_required" | "waiting" | "completed" | "informational";

export type Priority = "high" | "medium" | "low";

export interface Category {
  id: CategoryId;
  label: string;
  description: string;
  count: number;
}

export interface DocumentInsights {
  summary: string;
  important: { label: string; value: string }[];
  nextSteps: string[];
}

export interface KlarioDocument {
  id: string;
  title: string;
  sender: string;
  category: CategoryId;
  status: DocumentStatus;
  priority?: Priority;
  receivedAt: string; // ISO
  deadline?: string; // ISO
  pages: number;
  language: "de" | "en";
  originalText: string;
  translatedText: string;
  insights: DocumentInsights;
  protectedFields: { label: string; masked: string }[];
}

export interface ActionItem {
  id: string;
  documentId: string;
  documentTitle: string;
  title: string;
  dueDate: string; // ISO
  priority: Priority;
  completed: boolean;
}

export interface SearchResults {
  documents: KlarioDocument[];
  actions: ActionItem[];
  categories: Category[];
}
