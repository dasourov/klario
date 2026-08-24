/**
 * Service layer.
 *
 * Every function here mirrors a future FastAPI endpoint. Swap the mock
 * implementations for `fetch(`${API_BASE}/...`)` calls without touching the UI.
 */
import { ACTIONS, CATEGORIES, DOCUMENTS } from "@/lib/mock-data";
import type { ActionItem, Category, CategoryId, KlarioDocument, SearchResults } from "@/lib/types";

export const API_BASE = "/api";

const latency = (ms = 450) => new Promise((r) => setTimeout(r, ms));

/* ------------------------------- documents ------------------------------- */
export const documentsApi = {
  async list(params?: { category?: CategoryId; query?: string }): Promise<KlarioDocument[]> {
    await latency();
    let items = [...DOCUMENTS];
    if (params?.category) items = items.filter((d) => d.category === params.category);
    if (params?.query) {
      const q = params.query.toLowerCase();
      items = items.filter(
        (d) =>
          d.title.toLowerCase().includes(q) ||
          d.sender.toLowerCase().includes(q) ||
          d.translatedText.toLowerCase().includes(q),
      );
    }
    return items.sort((a, b) => b.receivedAt.localeCompare(a.receivedAt));
  },

  async get(id: string): Promise<KlarioDocument> {
    await latency(350);
    const doc = DOCUMENTS.find((d) => d.id === id);
    if (!doc) throw new Error("Document not found");
    return doc;
  },

  async upload(_file: { name: string; kind: "photo" | "image" | "pdf" }): Promise<{ id: string }> {
    await latency(600);
    return { id: DOCUMENTS[0]!.id };
  },
};

/* -------------------------------- analysis -------------------------------- */
export const analysisApi = {
  async insights(id: string) {
    await latency();
    return (await documentsApi.get(id)).insights;
  },
  async protectedFields(id: string) {
    await latency(300);
    return (await documentsApi.get(id)).protectedFields;
  },
};

/* ------------------------------- translation ------------------------------ */
export const translationApi = {
  async translate(id: string, _target: "en" = "en") {
    await latency();
    return (await documentsApi.get(id)).translatedText;
  },
};

/* --------------------------------- actions -------------------------------- */
export const actionsApi = {
  async list(): Promise<ActionItem[]> {
    await latency();
    return [...ACTIONS].sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  },
  async setCompleted(id: string, completed: boolean): Promise<ActionItem> {
    await latency(200);
    const action = ACTIONS.find((a) => a.id === id);
    if (!action) throw new Error("Action not found");
    return { ...action, completed };
  },
};

/* ------------------------------- categories ------------------------------- */
export const categoriesApi = {
  async list(): Promise<Category[]> {
    await latency(300);
    return CATEGORIES;
  },
};

/* --------------------------------- search --------------------------------- */
export const searchApi = {
  async search(query: string): Promise<SearchResults> {
    await latency(250);
    const q = query.trim().toLowerCase();
    if (!q) return { documents: [], actions: [], categories: [] };
    return {
      documents: DOCUMENTS.filter(
        (d) =>
          d.title.toLowerCase().includes(q) ||
          d.sender.toLowerCase().includes(q) ||
          d.translatedText.toLowerCase().includes(q),
      ).slice(0, 6),
      actions: ACTIONS.filter((a) => a.title.toLowerCase().includes(q)).slice(0, 4),
      categories: CATEGORIES.filter((c) => c.label.toLowerCase().includes(q)).slice(0, 4),
    };
  },
};

/* ---------------------------------- auth ---------------------------------- */
export const authApi = {
  async me() {
    await latency(150);
    return { id: "usr-1", name: "Amara Okafor", email: "amara@tum.de", city: "München" };
  },
  async signOut() {
    await latency(150);
  },
};

/* -------------------------------- assistant -------------------------------- */
export const assistantApi = {
  /** Placeholder: no AI logic on the frontend. Backend will stream a reply. */
  async ask(_question: string): Promise<{ answer: string; sources: string[] }> {
    await latency(900);
    return {
      answer:
        "This is a placeholder response. Once Klario is connected to the backend, answers will be generated from your stored documents and always cite the source letter.",
      sources: ["Residence Permit — Additional Documents"],
    };
  },
};
