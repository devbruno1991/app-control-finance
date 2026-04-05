import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import {
  transactionsData,
  type TransactionItem,
} from "@/features/transactions/transactions-data";
import {
  initialCategories,
  type Category,
} from "@/features/categories/categories-data";

export type CreditCard = {
  id: string;
  name: string;
  printedName: string;
  brand: string;
  limit: number;
  closingDay: number;
  dueDay: number;
  isDefault: boolean;
};

export const AGENDA_EVENT_TYPES = ["evento", "lembrete", "financeiro"] as const;
export const AGENDA_EVENT_STATUSES = ["ativo", "concluido"] as const;

export type AgendaEventType = (typeof AGENDA_EVENT_TYPES)[number];
export type AgendaEventStatus = (typeof AGENDA_EVENT_STATUSES)[number];

export type AgendaEvent = {
  id: string;
  title: string;
  description: string;
  date: string;
  type: AgendaEventType;
  status: AgendaEventStatus;
};

type NewTransaction = Omit<TransactionItem, "id">;
type NewCategory = Omit<Category, "id">;
type NewCreditCard = Omit<CreditCard, "id">;
type NewAgendaEvent = Omit<AgendaEvent, "id">;

type FinanceStore = {
  transactions: TransactionItem[];
  categories: Category[];
  cards: CreditCard[];
  agendaEvents: AgendaEvent[];
  addTransaction: (payload: NewTransaction) => void;
  updateTransaction: (id: string, payload: NewTransaction) => void;
  deleteTransaction: (id: string) => void;
  addCategory: (payload: NewCategory) => void;
  updateCategory: (id: string, payload: NewCategory) => void;
  deleteCategory: (id: string) => void;
  addCard: (payload: NewCreditCard) => void;
  updateCard: (id: string, payload: NewCreditCard) => void;
  deleteCard: (id: string) => void;
  setDefaultCard: (id: string) => void;
  addAgendaEvent: (payload: NewAgendaEvent) => void;
  updateAgendaEvent: (id: string, payload: NewAgendaEvent) => void;
  deleteAgendaEvent: (id: string) => void;
  resetFinanceData: () => void;
};

const initialTransactionsSeed = [...transactionsData];
const initialCategoriesSeed = [...initialCategories];
const initialCardsSeed: CreditCard[] = [];
const initialAgendaEventsSeed: AgendaEvent[] = [];

export const useFinanceStore = create<FinanceStore>()(
  persist(
    (set) => ({
      transactions: initialTransactionsSeed,
      categories: initialCategoriesSeed,
      cards: initialCardsSeed,
      agendaEvents: initialAgendaEventsSeed,

      addTransaction: (payload) =>
        set((state) => ({
          transactions: [{ id: crypto.randomUUID(), ...payload }, ...state.transactions],
        })),

      updateTransaction: (id, payload) =>
        set((state) => ({
          transactions: state.transactions.map((item) =>
            item.id === id ? { ...item, ...payload } : item
          ),
        })),

      deleteTransaction: (id) =>
        set((state) => ({
          transactions: state.transactions.filter((item) => item.id !== id),
        })),

      addCategory: (payload) =>
        set((state) => ({
          categories: [...state.categories, { id: crypto.randomUUID(), ...payload }],
        })),

      updateCategory: (id, payload) =>
        set((state) => ({
          categories: state.categories.map((category) =>
            category.id === id ? { ...category, ...payload } : category
          ),
        })),

      deleteCategory: (id) =>
        set((state) => ({
          categories: state.categories.filter((category) => category.id !== id),
        })),

      addCard: (payload) =>
        set((state) => {
          const newCardId = crypto.randomUUID();

          if (payload.isDefault) {
            return {
              cards: [
                ...state.cards.map((card) => ({ ...card, isDefault: false })),
                { id: newCardId, ...payload, isDefault: true },
              ],
            };
          }

          return {
            cards: [...state.cards, { id: newCardId, ...payload }],
          };
        }),

      updateCard: (id, payload) =>
        set((state) => {
          if (payload.isDefault) {
            return {
              cards: state.cards.map((card) =>
                card.id === id
                  ? { ...card, ...payload, isDefault: true }
                  : { ...card, isDefault: false }
              ),
            };
          }

          return {
            cards: state.cards.map((card) => (card.id === id ? { ...card, ...payload } : card)),
          };
        }),

      deleteCard: (id) =>
        set((state) => {
          const remainingCards = state.cards.filter((card) => card.id !== id);

          if (remainingCards.length > 0 && !remainingCards.some((card) => card.isDefault)) {
            const [firstCard, ...restCards] = remainingCards;
            return {
              cards: [{ ...firstCard, isDefault: true }, ...restCards],
            };
          }

          return {
            cards: remainingCards,
          };
        }),

      setDefaultCard: (id) =>
        set((state) => ({
          cards: state.cards.map((card) => ({
            ...card,
            isDefault: card.id === id,
          })),
        })),

      addAgendaEvent: (payload) =>
        set((state) => ({
          agendaEvents: [{ id: crypto.randomUUID(), ...payload }, ...state.agendaEvents],
        })),

      updateAgendaEvent: (id, payload) =>
        set((state) => ({
          agendaEvents: state.agendaEvents.map((event) =>
            event.id === id ? { ...event, ...payload } : event
          ),
        })),

      deleteAgendaEvent: (id) =>
        set((state) => ({
          agendaEvents: state.agendaEvents.filter((event) => event.id !== id),
        })),

      resetFinanceData: () =>
        set({
          transactions: [...transactionsData],
          categories: [...initialCategories],
          cards: [...initialCardsSeed],
          agendaEvents: [...initialAgendaEventsSeed],
        }),
    }),
    {
      name: "meu-controle-finance-store",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        transactions: state.transactions,
        categories: state.categories,
        cards: state.cards,
        agendaEvents: state.agendaEvents,
      }),
    }
  )
);
