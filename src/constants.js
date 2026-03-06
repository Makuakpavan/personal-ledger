export const COLORS = {
  gold: "#c9a96e",
  green: "#6b8a7a",
  red: "#8a5a5a",
  blue: "#5a6b8a",
  purple: "#7a5a6b",
  mid: "#8a7560",
  muted: "#4a4a4a",
  bg: "#080808",
  card: "#0e0e0e",
  border: "#1c1c1c",
  text: "#e8e0d0",
  dim: "#555",
  faint: "#444",
};

export const CAT_COLORS = {
  Housing: COLORS.gold,
  Food: COLORS.mid,
  Transport: COLORS.green,
  Subscriptions: COLORS.blue,
  Health: COLORS.purple,
  Other: COLORS.muted,
};

export const GOAL_COLORS = [
  COLORS.gold,
  COLORS.green,
  COLORS.blue,
  COLORS.purple,
  COLORS.mid,
];

export const CATS = [
  "Income",
  "Housing",
  "Food",
  "Transport",
  "Subscriptions",
  "Health",
  "Other",
];

export const fmt = (v) => `$${Number(v).toLocaleString()}`;

export const INITIAL_STATE = {
  income: 6300,
  transactions: [
    {
      id: 1,
      label: "Salary deposit",
      category: "Income",
      amount: 6300,
      date: "Mar 01",
      type: "credit",
    },
    {
      id: 2,
      label: "Rent payment",
      category: "Housing",
      amount: 1480,
      date: "Mar 02",
      type: "debit",
    },
    {
      id: 3,
      label: "Whole Foods",
      category: "Food",
      amount: 148,
      date: "Mar 03",
      type: "debit",
    },
    {
      id: 4,
      label: "Netflix / Spotify",
      category: "Subscriptions",
      amount: 28,
      date: "Mar 04",
      type: "debit",
    },
    {
      id: 5,
      label: "Freelance project",
      category: "Income",
      amount: 850,
      date: "Mar 05",
      type: "credit",
    },
    {
      id: 6,
      label: "Gas station",
      category: "Transport",
      amount: 62,
      date: "Mar 05",
      type: "debit",
    },
    {
      id: 7,
      label: "Pharmacy",
      category: "Health",
      amount: 44,
      date: "Mar 05",
      type: "debit",
    },
  ],
  goals: [
    { id: 1, label: "Emergency fund", current: 8400, target: 12000 },
    { id: 2, label: "Vacation — Tokyo", current: 2100, target: 4500 },
    { id: 3, label: "New laptop", current: 650, target: 2000 },
  ],
  netWorthBase: [
    { month: "Aug", value: 41200 },
    { month: "Sep", value: 43800 },
    { month: "Oct", value: 42100 },
    { month: "Nov", value: 45600 },
    { month: "Dec", value: 44200 },
    { month: "Jan", value: 47800 },
    { month: "Feb", value: 49300 },
  ],
};
