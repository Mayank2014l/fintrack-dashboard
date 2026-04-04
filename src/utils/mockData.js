export const initialTransactions = [
  {
    id: "tx-1",
    date: "2026-04-01T10:00:00.000Z",
    amount: 5200,
    category: "Salary",
    type: "income",
    description: "Monthly Salary",
  },
  {
    id: "tx-2",
    date: "2026-04-02T14:30:00.000Z",
    amount: 150,
    category: "Groceries",
    type: "expense",
    description: "Whole Foods Market",
  },
  {
    id: "tx-3",
    date: "2026-04-03T09:15:00.000Z",
    amount: 45,
    category: "Entertainment",
    type: "expense",
    description: "Netflix Subscription",
  },
  {
    id: "tx-4",
    date: "2026-04-04T18:45:00.000Z",
    amount: 120,
    category: "Dining",
    type: "expense",
    description: "Dinner at Luigi's",
  },
  {
    id: "tx-5",
    date: "2026-04-05T11:20:00.000Z",
    amount: 800,
    category: "Freelance",
    type: "income",
    description: "UI/UX Design Project",
  },
  {
    id: "tx-6",
    date: "2026-03-28T08:00:00.000Z",
    amount: 1500,
    category: "Rent",
    type: "expense",
    description: "Apartment Rent",
  },
  {
    id: "tx-7",
    date: "2026-03-29T16:10:00.000Z",
    amount: 60,
    category: "Transport",
    type: "expense",
    description: "Uber rides",
  },
];

export const CATEGORIES = {
  income: ["Salary", "Freelance", "Investments", "Other"],
  expense: ["Rent", "Groceries", "Dining", "Entertainment", "Transport", "Utilities", "Other"]
};
