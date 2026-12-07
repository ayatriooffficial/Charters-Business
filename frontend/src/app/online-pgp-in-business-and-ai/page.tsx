import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Sections from "@/components/online-pgp/Sections";
import "@/components/online-pgp/online-pgp.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-pgp",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Online PGP in Business and AI",
  description:
    "A 12-month online programme in business and AI: specialisation tracks, live case studies, mentor-led reviews and a portfolio-ready capstone.",
  alternates: {
    canonical: "/online-pgp-in-business-and-ai",
  },
};

export default function OnlinePgpInBusinessAndAiPage() {
  return (
    <div className={`online-pgp-root ${plusJakartaSans.variable}`}>
      <Sections />
    </div>
  );
}
