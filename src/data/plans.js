// Subscription plans data
export const plans = [
  {
    id: 1,
    name: "Monthly Heat",
    price: 59,
    period: "month",
    savePercent: 10,
    features: [
      "All 3 exclusive sauces",
      "Free shipping",
      "Cancel anytime",
      "Member-only recipes"
    ],
    cta: "Subscribe Monthly",
    popular: false
  },
  {
    id: 2,
    name: "Quarterly Fire",
    price: 159,
    period: "quarter",
    savePercent: 20,
    features: [
      "All 3 exclusive sauces",
      "Free priority shipping",
      "Cancel anytime",
      "Member-only recipes",
      "Digital recipe book (PDF)"
    ],
    cta: "Subscribe Quarterly",
    popular: true,
    badge: "MOST POPULAR"
  },
  {
    id: 3,
    name: "Annual Inferno",
    price: 599,
    period: "year",
    savePercent: 30,
    features: [
      "All 3 exclusive sauces (4 bottles each)",
      "Free priority shipping",
      "Cancel anytime",
      "Member-only recipes",
      "Digital + Physical recipe book",
      "Exclusive Fire & Brimstone apron",
      "Early access to limited releases"
    ],
    cta: "Subscribe Annually",
    popular: false,
    badge: "BEST VALUE"
  }
];
