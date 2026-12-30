import type { ProgrammePricingCard } from "./types";

const programmeFee = "₹3,200";
const totalFee = "₹42,000";
const applicationFee = "₹1,000";
const laptopFee = "₹7,000";
const paymentOptions = "Direct payment, or EMI via approved NBFC partners.";

export const sharedPricingCard = {
  title: "Programme fee",
  programmeFee,
  total: `Total ${programmeFee}`,
  feeBreakdown: "Programme fee may change with Laptop Fee:₹7,000",
  ctaPrimary: "Request a Demo Class",
  ctaSecondary: "Placement Report",
  payment: {
    title: "Payment",
    rows: [
      {
        label: "Application fee",
        value: applicationFee,
        note: "(non-refundable, separate from the programme fee)",
      },
      {
        label: "Total Programme fee",
        value: "₹49,000",
        note: "(included Laptop, books your slot)",
      },
      {
        label: "Laptop fee",
        value: laptopFee,
        note: "(before end of Jan 2027)",
      },
    ],
    note: `${paymentOptions} The full programme fee must be paid before the programme begins.`,
  },
  refund: {
    title: "Refund policy",
    row: {
      label: "After your seat is confirmed",
      value: "No refund",
      note: "The application fee is also non-refundable.",
    },
  },
} satisfies Omit<ProgrammePricingCard, "highlightFeatures">;

export const programmeFeeFaq =
  `The programme fee is ${programmeFee}. The total is ${totalFee} all-in, including the ${laptopFee} laptop fee. The separate ${applicationFee} application fee is non-refundable. You can pay directly or use EMI via approved NBFC partners.`;
