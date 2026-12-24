"use client";

import { Fragment } from "react";

interface ComparisonPoint {
  label?: string;
  text: string;
}

interface ComparisonCard {
  id: string;
  title: string;
  subtitle: string;
  points: ComparisonPoint[];
  highlights: string[];
  featured?: boolean;
}

/**
 * Cards ordered left-to-right to match the formula heading: CA + CPA = CBA
 */
const COMPARISON_CARDS: ComparisonCard[] = [
  {
    id: "ca",
    title: "CA – Chartered Accountant",
    subtitle: "The Indian Professional Accountancy Qualification",
    points: [
      {
        label: "Professional Qualification:",
        text: "Awarded by the Institute of Chartered Accountants of India (ICAI).",
      },
      {
        label: "Three Examination Levels:",
        text: "Foundation, Intermediate and Final under the current scheme.",
      },
      {
        label: "Comprehensive Accounting Education:",
        text: "Financial accounting, taxation, auditing, corporate law and financial reporting.",
      },
      {
        label: "Taxation & Compliance:",
        text: "Indian direct taxation, GST and regulatory compliance.",
      },
      {
        label: "Practical Training:",
        text: "Structured practical training under ICAI's applicable requirements.",
      },
      {
        label: "Career Focus:",
        text: "Chartered accountancy, audit, taxation, financial reporting and professional advisory.",
      },
    ],
    highlights: [
      "India's Professional Chartered Accountancy Qualification",
      "3 Examination Levels",
      "Accounting, Taxation & Auditing",
      "Corporate Law & Financial Reporting",
    ],
  },
  {
    id: "cpa",
    title: "CPA – Certified Public Accountant",
    subtitle: "U.S. Public Accounting Qualification",
    points: [
      {
        text: "The American black-belt (with global recognition).",
      },
      {
        label: "Graduation is an eligibility requirement.",
        text: "Complements university coursework — therefore, only 4 exams.",
      },
      {
        text: "If you want to work with Big 4 & MNCs in India / work in the U.S.",
      },
    ],
    highlights: [
      "Global Recognition",
      "Graduation Eligibility Requirement",
      "4 Exams",
      "Big 4 & MNCs in India / U.S.",
    ],
  },
  {
    id: "cba",
    title: "CBA™ – Certified Business Accountant",
    subtitle: "The Integrated Accounting & Business Finance Programme",
    featured: true,
    points: [
      {
        label: "7-Month Integrated Programme:",
        text: "3 months of structured foundation training + 4 months of internship.",
      },
      {
        label: "Dual-Curriculum Learning Approach:",
        text: "Integrates selected concepts from US-CMA management accounting and ICAI CA accounting, taxation and compliance subjects.",
      },
      {
        label: "Real Client Data from 5 Countries:",
        text: "Gain exposure to practical accounting workflows and international business environments.",
      },
      {
        label: "AI-Powered Accounting:",
        text: "Learn AI-assisted accounting, financial analysis, automation and reporting workflows.",
      },
      {
        label: "Industry-Focused Learning:",
        text: "Work on accounting assignments, financial reporting, taxation, reconciliations and business case studies.",
      },
      {
        label: "Internship Experience:",
        text: "Apply classroom learning through faculty-guided workplace projects and internship opportunities.",
      },
    ],
    highlights: [
      "Indian Accounting + US Management Accounting Concepts",
      "Real Client Projects Across 5 Countries",
      "AI-Integrated Accounting & Finance",
      "4-Month Internship Component",
      "Practical Corporate Accounting Skills",
    ],
  },
];

const SYMBOLS: Array<{ symbol: string; label: string }> = [
  { symbol: "+", label: "plus" },
  { symbol: "=", label: "equals" },
];

export default function CbaComparisonSection() {
  return (
    <section
      className="bg-white py-8 sm:py-10 lg:py-11 text-black"
      aria-labelledby="cba-comparison-heading"
    >
      <div className="w-full px-3 sm:px-4 md:px-0">
        {/* Heading & Formula */}
        <div className="text-center mb-5 sm:mb-6">
          <p className="text-[11px] sm:text-xs font-semibold text-[#B30437] tracking-wider uppercase mb-1.5">
            PROGRAMME COMPARISON
          </p>
          <h2
            id="cba-comparison-heading"
            className="text-2xl sm:text-3xl md:text-[32px] font-bold leading-tight text-[#111827] tracking-tight"
          >
            <span>CA</span>
            <span className="mx-2 text-[#5f6368] font-semibold">+</span>
            <span>CPA</span>
            <span className="mx-2 text-[#5f6368] font-semibold">=</span>
            <span className="text-[#B30437]">CBA</span>
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-[#5f6368] max-w-2xl mx-auto leading-snug">
            Two Accounting Pathways. One Practical Business Accounting Experience.
          </p>
        </div>

        {/* Horizontally scrollable on mobile/tablet; 3-column grid on desktop */}
        <div
          className="w-full overflow-x-auto overscroll-x-contain pb-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          role="region"
          aria-label="CA plus CPA equals CBA comparison cards"
        >
          <div className="relative flex flex-nowrap items-stretch gap-2.5 sm:gap-3 py-1 px-0.5 snap-x snap-mandatory lg:snap-none lg:grid lg:grid-cols-3 lg:gap-0 lg:py-0 lg:px-0">
            {COMPARISON_CARDS.map((card, index) => (
              <Fragment key={card.id}>
                <article
                  className={`flex flex-col shrink-0 w-[78vw] min-w-[264px] max-w-[300px] sm:w-[300px] md:w-[310px] snap-center lg:w-auto lg:min-w-0 lg:max-w-none lg:shrink rounded-xl lg:rounded-none bg-white overflow-hidden transition-shadow duration-200 ${
                    card.featured
                      ? "border-2 border-[#B30437] shadow-[0_10px_24px_-12px_rgba(179,4,55,0.28)] lg:shadow-none lg:relative lg:z-10"
                      : index === 0
                        ? "border border-gray-200 shadow-[0_6px_18px_-12px_rgba(0,0,0,0.14)] lg:shadow-none lg:border-y lg:border-l-0 lg:border-r lg:border-gray-200"
                        : "border border-gray-200 shadow-[0_6px_18px_-12px_rgba(0,0,0,0.14)] lg:shadow-none lg:border-y lg:border-l-0 lg:border-r-0 lg:border-gray-200"
                  }`}
                >
                  {/* Top accent bar */}
                  <div
                    aria-hidden="true"
                    className={
                      card.featured
                        ? "h-1 w-full bg-[#B30437]"
                        : "h-1 w-full bg-[#F6F4F2] border-b border-gray-200"
                    }
                  />

                  <div className="flex flex-col flex-1 p-3.5 sm:p-4">
                    {/* Card Heading */}
                    <div className="pb-2.5 mb-2.5 border-b border-gray-200">
                      {card.featured ? (
                        <span className="inline-block mb-1 px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-wider bg-[#B30437] text-white">
                          Integrated Programme
                        </span>
                      ) : (
                        <span
                          aria-hidden="true"
                          className="hidden lg:inline-block mb-1 px-2 py-0.5 text-[9.5px] leading-normal font-bold uppercase tracking-wider invisible select-none"
                        >
                          Spacer
                        </span>
                      )}
                      <h3
                        className={`text-[15px] sm:text-[16px] font-bold leading-snug ${
                          card.featured ? "text-[#B30437]" : "text-[#111827]"
                        }`}
                      >
                        {card.title}
                      </h3>
                      <p className="mt-0.5 text-[11px] sm:text-[11.5px] font-medium text-[#5f6368] leading-snug">
                        {card.subtitle}
                      </p>
                    </div>

                    {/* Card Details */}
                    <ul className="space-y-1.5 mb-3 flex-1" role="list">
                      {card.points.map((point, pointIdx) => (
                        <li
                          key={point.label ?? `${card.id}-point-${pointIdx}`}
                          className="flex items-start gap-2 text-[11.5px] sm:text-[12px] leading-[1.38]"
                        >
                          <span
                            aria-hidden="true"
                            className={`mt-1.5 h-1.5 w-1.5 rounded-full shrink-0 ${
                              card.featured ? "bg-[#B30437]" : "bg-gray-500"
                            }`}
                          />
                          <span className="text-[#4b5563]">
                            {point.label && (
                              <>
                                <strong className="font-semibold text-[#111827]">
                                  {point.label}
                                </strong>{" "}
                              </>
                            )}
                            {point.text}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {/* Compact Highlight Box anchored cleanly at the bottom */}
                    <div
                      className={`mt-auto rounded-lg p-2.5 border ${
                        card.featured
                          ? "bg-[#B30437]/[0.05] border-[#B30437]/25"
                          : "bg-[#F6F4F2] border-gray-200"
                      }`}
                    >
                      <p
                        className={`text-[9.5px] font-bold uppercase tracking-widest mb-1 ${
                          card.featured ? "text-[#B30437]" : "text-[#111827]"
                        }`}
                      >
                        Key Highlights
                      </p>
                      <ul className="space-y-0.5" role="list">
                        {card.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-1.5 text-[11px] sm:text-[11.5px] font-semibold text-[#1f2937] leading-snug"
                          >
                            <span
                              aria-hidden="true"
                              className={`mt-px text-[10.5px] font-bold shrink-0 ${
                                card.featured ? "text-[#B30437]" : "text-[#8B0329]"
                              }`}
                            >
                              ✓
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>

                {/* Mobile/tablet inline circular operator badge */}
                {index < SYMBOLS.length && (
                  <div className="flex lg:hidden items-center justify-center shrink-0">
                    <span
                      aria-label={SYMBOLS[index].label}
                      className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#B30437] text-white text-xl font-bold leading-none shadow-sm ring-4 ring-[#F6F4F2] select-none"
                    >
                      {SYMBOLS[index].symbol}
                    </span>
                  </div>
                )}
              </Fragment>
            ))}

            {/* Desktop circular operator badges centered on the shared column boundaries */}
            {SYMBOLS.map((op, index) => (
              <span
                key={`desktop-op-${op.label}`}
                aria-hidden="true"
                className={`hidden lg:flex items-center justify-center absolute top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-[#B30437] text-white text-lg font-bold leading-none shadow-sm ring-2 ring-white select-none pointer-events-none ${
                  index === 0 ? "left-1/3" : "left-2/3"
                }`}
              >
                {op.symbol}
              </span>
            ))}
          </div>
        </div>

        {/* Concluding Section */}
        <div className="mt-5 sm:mt-6 bg-[#F6F4F2] border border-gray-200 border-l-4 border-l-[#B30437] px-4 py-4 sm:px-6 sm:py-5 text-center">
          <h3 className="text-[15px] sm:text-lg font-bold text-[#111827] leading-snug">
            Learn Accounting. Understand Business. Gain Real Industry Experience.
          </h3>
          <div className="mt-2 max-w-3xl mx-auto space-y-1.5 text-xs sm:text-[13px] text-[#4b5563] leading-relaxed">
            <p>
              CBA™ brings together selected Indian accounting and taxation
              concepts, American management accounting principles, AI-powered
              financial workflows and international client-project exposure in
              one structured seven-month programme.
            </p>
            <p className="font-semibold text-[#111827]">
              Start with practical accounting in Month 1. Progress towards
              workplace experience and global career opportunities.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
