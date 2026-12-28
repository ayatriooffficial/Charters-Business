"use client";

import { useState, memo, useRef, useEffect, type KeyboardEvent } from "react";
import Image from "next/image";

type DetailTabKey = "clients" | "cases" | "internships";

interface CaseStudyEntry {
  company: string;
  description: string;
}

interface PartnerLogo {
  name: string;
  logo: string;
}

interface MarketData {
  id: string;
  location: string;
  navLabel: string;
  flag: string;
  eyebrow: string;
  heroImage: string;
  fallbackImage: string;
  objectPosition: string;
  heroAlt: string;
  headline: string;
  summary: string;
  focusTags: string[];
  realClients: string[];
  caseStudies: CaseStudyEntry[];
  internshipRoles: string[];
  careerPathway?: string;
  researchBasis?: string;
  partners: PartnerLogo[];
}

const marketsData: MarketData[] = [
  {
    id: "india",
    location: "India",
    navLabel: "India",
    flag: "https://flagcdn.com/w40/in.png",
    eyebrow: "01 · HOME MARKET",
    heroImage: "/images/markets/india.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1600&h=900&q=80",
    objectPosition: "center 45%",
    heroAlt:
      "Bandra-Kurla Complex financial district and NSE headquarters in Mumbai, India",
    headline: "Build your foundation in modern corporate accounting.",
    summary:
      "Understand how Indian companies manage financial transactions, taxation, payroll, compliance and reporting. From your first month, develop practical accounting skills by working with authorised client records and real-world business assignments.",
    focusTags: [
      "GST",
      "TDS/TCS",
      "Tally Prime",
      "Payroll",
      "Financial Reporting",
      "SAP",
      "Excel",
      "Power BI",
    ],
    realClients: [
      "Core accounting and bookkeeping.",
      "GST taxation and compliance.",
      "Income Tax and TDS.",
      "Audit and assurance.",
      "Company law and ROC compliance.",
    ],
    caseStudies: [
      {
        company: "Tata Consultancy Services (TCS)",
        description:
          "Corporate financial operations, service revenue and project profitability.",
      },
      {
        company: "Reliance Industries",
        description:
          "Business segment reporting, working capital and financial performance.",
      },
      {
        company: "Infosys",
        description:
          "Revenue recognition, global service delivery and financial reporting.",
      },
    ],
    internshipRoles: [
      "Junior Accounts Executive.",
      "Accounts Payable/Receivable Intern.",
      "GST and Taxation Intern.",
      "Financial Reporting Intern.",
      "Payroll Operations Intern.",
      "MIS and Financial Analyst Intern.",
    ],
    careerPathway:
      "Accounts Executive → Senior Accounts Executive → Finance Analyst → Corporate Accountant.",
    partners: [
      { name: "TCS", logo: "/logos/student-at-tcs.avif" },
      { name: "Reliance", logo: "/logos/student-at-reliance.avif" },
      {
        name: "Aditya Birla Group",
        logo: "/logos/student-at-aditya-birla.avif",
      },
      { name: "Genpact", logo: "/logos/student-at-genpact.avif" },
      { name: "Jumbotail", logo: "/logos/student-at-jumbotail.avif" },
      { name: "Urban Company", logo: "/logos/student-at-urban-company.avif" },
      {
        name: "Mosaic Wellness",
        logo: "/logos/student-at-mosaic-wellness.avif",
      },
    ],
  },
  {
    id: "uae",
    location: "United Arab Emirates (UAE)",
    navLabel: "UAE",
    flag: "https://flagcdn.com/w40/ae.png",
    eyebrow: "02 · GCC MARKET",
    heroImage: "/images/markets/uae.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&h=675&q=75",
    objectPosition: "center 35%",
    heroAlt:
      "Burj Khalifa and Downtown Dubai skyline in the United Arab Emirates",
    headline:
      "Understand international accounting in one of the world's leading business hubs.",
    summary:
      "Explore how UAE businesses manage VAT, corporate taxation, international transactions, financial reporting and payroll. Understand the accounting environment of companies operating across Dubai and the wider UAE.",
    focusTags: [
      "VAT",
      "Corporate Tax",
      "IFRS",
      "Payroll",
      "Financial Reporting",
      "International Trade",
      "Accounts Management",
    ],
    realClients: [
      "VAT purchase and sales invoice recording.",
      "VAT input and output reconciliation.",
      "Accounts payable and receivable.",
      "Multi-currency transaction recording.",
      "Corporate expense classification.",
      "Payroll and employee expense reporting.",
      "Financial statements and monthly closing.",
    ],
    caseStudies: [
      {
        company: "DP World",
        description:
          "International trade, logistics accounting, revenue and cost management.",
      },
      {
        company: "Emirates Group",
        description:
          "Airline financial operations, operating costs and revenue management.",
      },
      {
        company: "Emaar Properties",
        description:
          "Property development accounting, project costs and financial reporting.",
      },
    ],
    internshipRoles: [
      "Junior Accountant.",
      "VAT Accounting Intern.",
      "Accounts Payable/Receivable Intern.",
      "Finance Operations Intern.",
      "Financial Reporting Assistant.",
      "Payroll Accounting Intern.",
    ],
    careerPathway:
      "Junior Accountant → Accountant → Senior Accountant → Finance Executive.",
    researchBasis:
      "UAE taxation includes VAT and corporate tax, and businesses have financial record-keeping obligations.",
    partners: [
      { name: "Arabian-Access", logo: "/logos/student-at-arabian-access.avif" },
      { name: "CBD", logo: "/logos/student-at-cbd.avif" },
    ],
  },
  {
    id: "united-states",
    location: "United States",
    navLabel: "United States",
    flag: "https://flagcdn.com/w40/us.png",
    eyebrow: "03 · INTERNATIONAL MARKET",
    heroImage: "/images/markets/united-states.jpg",
    fallbackImage:
      "https://res.cloudinary.com/ducgcl4dg/image/upload/v1786641089/student-internship-at-google_ixdhfk.avif",
    objectPosition: "center 45%",
    heroAlt:
      "Lower Manhattan skyline and One World Trade Center in New York, United States",
    headline: "Explore the accounting systems behind global businesses.",
    summary:
      "Understand how American companies manage financial reporting, payroll, business taxation, transaction processing and financial analysis. Learn how finance teams work with multiple departments, business units and financial systems.",
    focusTags: [
      "US GAAP Concepts",
      "Bookkeeping",
      "Accounts Payable",
      "Accounts Receivable",
      "Payroll",
      "Sales Tax",
      "Financial Analysis",
    ],
    realClients: [
      "Invoice processing and vendor management.",
      "Customer billing and payment tracking.",
      "Bank and credit card reconciliation.",
      "Accounts payable ageing reports.",
      "Accounts receivable ageing reports.",
      "Payroll journal entries and expense tracking.",
      "Month-end closing and financial statements.",
    ],
    caseStudies: [
      {
        company: "Amazon",
        description:
          "Revenue streams, inventory accounting and fulfilment costs.",
      },
      {
        company: "Microsoft",
        description:
          "Subscription revenue, deferred revenue and financial reporting.",
      },
      {
        company: "Walmart",
        description:
          "Retail inventory, operating expenses and working capital.",
      },
    ],
    internshipRoles: [
      "Bookkeeping Intern.",
      "Accounts Payable Specialist Intern.",
      "Accounts Receivable Intern.",
      "Payroll Accounting Intern.",
      "Financial Operations Intern.",
      "Junior Financial Analyst.",
    ],
    careerPathway:
      "Bookkeeping Associate → Accounting Specialist → Financial Analyst → Senior Accountant.",
    researchBasis:
      "US business tax and employment tax obligations include income tax, withholding, Social Security, Medicare and employer reporting.",
    partners: [],
  },
  {
    id: "canada",
    location: "Canada",
    navLabel: "Canada",
    flag: "https://flagcdn.com/w40/ca.png",
    eyebrow: "04 · INTERNATIONAL MARKET",
    heroImage: "/images/markets/canada.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1506391965804-f99d20284339?auto=format&fit=crop&w=1600&h=900&q=80",
    objectPosition: "center 35%",
    heroAlt: "Toronto financial district and CN Tower in Canada",
    headline:
      "Develop practical accounting skills for a modern international business environment.",
    summary:
      "Learn how Canadian businesses handle bookkeeping, GST/HST, payroll, financial records, reconciliations and business reporting. Develop an understanding of how financial operations work across federal and provincial business environments.",
    focusTags: [
      "GST/HST",
      "Bookkeeping",
      "Payroll",
      "Accounts Reconciliation",
      "Financial Statements",
      "Business Reporting",
    ],
    realClients: [
      "Purchase and sales transaction processing.",
      "GST/HST classification and calculations.",
      "Vendor and customer reconciliations.",
      "Accounts payable and receivable ageing.",
      "Payroll journal entries and employee expense records.",
      "Bank reconciliation.",
      "Financial statement preparation.",
    ],
    caseStudies: [
      {
        company: "Shopify",
        description:
          "E-commerce revenue, merchant transactions and subscription business models.",
      },
      {
        company: "Royal Bank of Canada (RBC)",
        description:
          "Banking operations, financial reporting and risk management.",
      },
      {
        company: "Magna International",
        description:
          "Manufacturing costs, inventory and international business operations.",
      },
    ],
    internshipRoles: [
      "Junior Bookkeeper.",
      "Accounts Payable Intern.",
      "Accounts Receivable Intern.",
      "Payroll Accounting Intern.",
      "Financial Operations Intern.",
      "Junior Accounting Analyst.",
    ],
    careerPathway:
      "Bookkeeping Assistant → Accounting Technician → Accountant → Financial Analyst.",
    researchBasis:
      "Canada's GST/HST system includes federal GST and harmonised provincial tax arrangements.",
    partners: [],
  },
  {
    id: "saudi-arabia",
    location: "Saudi Arabia",
    navLabel: "Saudi Arabia",
    flag: "https://flagcdn.com/w40/sa.png",
    eyebrow: "05 · GCC MARKET",
    heroImage: "/images/markets/saudi-arabia.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1506795213373-430e921fe2ed?auto=format&fit=crop&w=1600&h=900&q=80",
    objectPosition: "center 35%",
    heroAlt:
      "King Abdullah Financial District skyline at sunset in Riyadh, Saudi Arabia",
    headline:
      "Understand digital taxation and financial operations in a growing business economy.",
    summary:
      "Explore how Saudi Arabian businesses manage VAT, electronic invoicing, accounting records, payroll and financial reporting. Understand how digital tax compliance and financial technology influence modern accounting departments.",
    focusTags: [
      "VAT",
      "ZATCA",
      "FATOORAH",
      "E-Invoicing",
      "Payroll",
      "Financial Reporting",
      "Accounts Management",
    ],
    realClients: [
      "Sales and purchase invoice processing.",
      "VAT transaction recording and reconciliation.",
      "E-invoice data validation exercises.",
      "Accounts payable and receivable.",
      "Vendor and customer ledger management.",
      "Payroll and expense accounting.",
      "Financial reporting and month-end closing.",
    ],
    caseStudies: [
      {
        company: "Saudi Aramco",
        description:
          "Revenue reporting, operating costs and capital expenditure.",
      },
      {
        company: "SABIC",
        description:
          "Manufacturing cost accounting, inventory and financial performance.",
      },
      {
        company: "Almarai",
        description:
          "Supply-chain costs, inventory and distribution accounting.",
      },
    ],
    internshipRoles: [
      "Junior Accountant.",
      "VAT Accounting Intern.",
      "E-Invoicing Operations Intern.",
      "Accounts Payable/Receivable Intern.",
      "Payroll Accounting Intern.",
      "Financial Reporting Assistant.",
    ],
    careerPathway:
      "Accounts Assistant → Junior Accountant → Finance Executive → Senior Accountant.",
    researchBasis:
      "Saudi Arabia's ZATCA administers VAT and its FATOORAH programme supports structured electronic invoicing.",
    partners: [],
  },
  {
    id: "qatar",
    location: "Qatar",
    navLabel: "Qatar",
    flag: "https://flagcdn.com/w40/qa.png",
    eyebrow: "06 · GCC MARKET",
    heroImage:
      "https://images.unsplash.com/photo-1662050196100-6f8afc83d585?auto=format&fit=crop&w=1600&h=900&q=80",
    fallbackImage:
      "https://res.cloudinary.com/ducgcl4dg/image/upload/v1786641089/student-internship-at-gulf-countries_ymutpn.avif",
    objectPosition: "center 50%",
    heroAlt: "Doha West Bay skyline in Qatar",
    headline: "GCC & international market network.",
    summary:
      "Part of Charters' Union's GCC & international market network — connecting students with real businesses and cultural heritage.",
    focusTags: [],
    realClients: [],
    caseStudies: [],
    internshipRoles: [],
    partners: [],
  },
  {
    id: "singapore",
    location: "Singapore",
    navLabel: "Singapore",
    flag: "https://flagcdn.com/w40/sg.png",
    eyebrow: "07 · INTERNATIONAL MARKET",
    heroImage:
      "https://images.unsplash.com/photo-1747582222899-9d4fdb5b2dc1?auto=format&fit=crop&w=1600&h=900&q=80",
    fallbackImage:
      "https://images.unsplash.com/photo-1547667807-d0f8efb9ec11?auto=format&fit=crop&w=1600&h=900&q=80",
    objectPosition: "center 50%",
    heroAlt: "Marina Bay Sands and Singapore waterfront skyline",
    headline: "Asia's fintech, sustainability, and innovation capital.",
    summary:
      "Discover Asia's fintech, sustainability, and innovation capital through regulatory agencies, labs, and product design workshops.",
    focusTags: [],
    realClients: [],
    caseStudies: [],
    internshipRoles: [],
    partners: [],
  },
];

const DETAIL_TABS: { key: DetailTabKey; label: string }[] = [
  { key: "clients", label: "Real Clients Data" },
  { key: "cases", label: "Top MNC Case Studies" },
  { key: "internships", label: "Internship Opportunities" },
];

function WorldImmersion() {
  const [activeMarketIndex, setActiveMarketIndex] = useState(0);
  const [activeTabByMarket, setActiveTabByMarket] = useState<
    Record<string, DetailTabKey>
  >({});
  const [loadedImages, setLoadedImages] = useState<Record<string, boolean>>({});
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const mobileCarouselRef = useRef<HTMLDivElement>(null);
  const isProgrammaticScrollRef = useRef(false);
  const scrollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activeMarket = marketsData[activeMarketIndex];
  const activeDetailTab: DetailTabKey =
    activeTabByMarket[activeMarket.id] ?? "clients";

  const setDetailTabForMarket = (marketId: string, tab: DetailTabKey) => {
    setActiveTabByMarket((prev) => ({ ...prev, [marketId]: tab }));
  };

  const markImageLoaded = (id: string) => {
    setLoadedImages((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  const selectMarket = (index: number, syncCarousel = true) => {
    setActiveMarketIndex(index);
    tabRefs.current[index]?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });

    if (syncCarousel && mobileCarouselRef.current) {
      const el = mobileCarouselRef.current;
      if (el.clientWidth > 0) {
        isProgrammaticScrollRef.current = true;
        el.scrollTo({
          left: index * el.clientWidth,
          behavior: "smooth",
        });
        if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
        scrollTimerRef.current = setTimeout(() => {
          isProgrammaticScrollRef.current = false;
        }, 450);
      }
    }
  };

  const stepMarket = (delta: number) => {
    selectMarket(
      (activeMarketIndex + delta + marketsData.length) % marketsData.length,
    );
  };

  const handleMarketKeyDown = (
    e: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const next = (index + 1) % marketsData.length;
      selectMarket(next);
      tabRefs.current[next]?.focus();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prev = (index - 1 + marketsData.length) % marketsData.length;
      selectMarket(prev);
      tabRefs.current[prev]?.focus();
    }
  };

  // Keep country timeline & info panel synced when swiping the mobile carousel
  useEffect(() => {
    const el = mobileCarouselRef.current;
    if (!el) return;

    let rafId = 0;
    const handleScroll = () => {
      if (isProgrammaticScrollRef.current) return;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (!el.clientWidth) return;
        const idx = Math.min(
          marketsData.length - 1,
          Math.max(0, Math.round(el.scrollLeft / el.clientWidth)),
        );
        setActiveMarketIndex((prev) => {
          if (prev !== idx) {
            tabRefs.current[idx]?.scrollIntoView({
              behavior: "smooth",
              inline: "center",
              block: "nearest",
            });
          }
          return idx;
        });
      });
    };

    el.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(rafId);
      if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
    };
  }, []);

  const progressPercent = (activeMarketIndex / (marketsData.length - 1)) * 100;
  const activeNumber = String(activeMarketIndex + 1).padStart(2, "0");

  const renderDetailContent = (market: MarketData, tab: DetailTabKey, isDark: boolean) => {
    const emptyClass = isDark
      ? "border border-dashed border-white/22 bg-white/5 py-4 px-[18px] text-[13px] leading-[1.55] text-white/78 [&_strong]:text-white"
      : "border border-dashed border-[#d1d5db] bg-[#f9fafb] py-3 px-3.5 text-[12.5px] leading-[1.5] text-[#4b5563]";
    const listClass = isDark
      ? "list-none m-0 p-0 flex flex-col gap-2"
      : "list-none m-0 p-0 flex flex-col gap-[7px]";
    const itemClass = isDark
      ? "flex items-start gap-2.5 text-[13px] leading-[1.48]"
      : "flex items-start gap-2 text-[12.5px] leading-[1.45]";
    const itemDescClass = isDark ? "text-white/86" : "text-[#374151]";
    const itemTitleClass = isDark
      ? "font-bold text-white"
      : "font-bold text-[#111827]";

    if (tab === "clients") {
      if (market.realClients.length === 0) {
        return (
          <div className={emptyClass}>
            Published real clients data for <strong>{market.location}</strong>{" "}
            is currently being finalized. Explore <strong>India</strong>,{" "}
            <strong>United Arab Emirates (UAE)</strong>,{" "}
            <strong>United States</strong>, <strong>Canada</strong>, or{" "}
            <strong>Saudi Arabia</strong> to view detailed market modules.
          </div>
        );
      }
      return (
        <ul className={listClass} role="list">
          {market.realClients.map((point) => (
            <li key={point} className={itemClass}>
              <span className={itemDescClass}>{point}</span>
            </li>
          ))}
        </ul>
      );
    }

    if (tab === "cases") {
      if (market.caseStudies.length === 0) {
        return (
          <div className={emptyClass}>
            Published MNC case studies for <strong>{market.location}</strong>{" "}
            are currently being finalized. Explore <strong>India</strong>,{" "}
            <strong>United Arab Emirates (UAE)</strong>,{" "}
            <strong>United States</strong>, <strong>Canada</strong>, or{" "}
            <strong>Saudi Arabia</strong> to view detailed case studies.
          </div>
        );
      }
      return (
        <ul className={listClass} role="list">
          {market.caseStudies.map((cs) => (
            <li key={cs.company} className={itemClass}>
              <span className={itemDescClass}>
                <strong className={itemTitleClass}>{cs.company}:</strong>{" "}
                {cs.description}
              </span>
            </li>
          ))}
        </ul>
      );
    }

    // internships
    if (market.internshipRoles.length === 0) {
      return (
        <div className={emptyClass}>
          Published internship opportunities for{" "}
          <strong>{market.location}</strong> are currently being finalized.
          Explore <strong>India</strong>,{" "}
          <strong>United Arab Emirates (UAE)</strong>,{" "}
          <strong>United States</strong>, <strong>Canada</strong>, or{" "}
          <strong>Saudi Arabia</strong> to view available roles and pathways.
        </div>
      );
    }

    return (
      <div>
        <p
          className={
            isDark
              ? "text-[11px] font-bold uppercase tracking-[0.08em] text-white/92 m-0 mb-2"
              : "text-[11.5px] font-bold uppercase tracking-[0.06em] text-[#111827] m-0 mb-2"
          }
        >
          Potential roles:
        </p>
        <ul className={listClass} role="list">
          {market.internshipRoles.map((role) => (
            <li key={role} className={itemClass}>
              <span className={itemDescClass}>{role}</span>
            </li>
          ))}
        </ul>
        {market.careerPathway && (
          <div
            className={
              isDark
                ? "mt-3 py-2.5 px-3 bg-[rgba(179,4,55,0.16)] border-l-[3px] border-[var(--primary,#b30437)] text-[12.5px] leading-[1.48]"
                : "mt-3 py-[9px] px-[11px] bg-[#f6f4f2] border-l-[3px] border-[var(--primary,#b30437)] text-[12px] leading-[1.48]"
            }
          >
            <span className={itemTitleClass}>Career pathway: </span>
            <span className={isDark ? "text-white/92" : "text-[#374151]"}>
              {market.careerPathway}
            </span>
          </div>
        )}
      </div>
    );
  };

  return (
    <section
      className="bg-white text-[#111827] pt-12 md:pt-[72px] isolate overflow-x-clip"
      aria-labelledby="international-markets-heading"
    >
      {/* Minimal custom CSS for keyframe animations and scrollbar-color (no built-in Tailwind equivalents) */}
      <style>{`
        @keyframes wi-shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
        .wi-img-shimmer {
          background: linear-gradient(110deg, #16161b 20%, #23232b 45%, #16161b 70%);
          background-size: 200% 100%;
          animation: wi-shimmer 1.8s linear infinite;
        }
        .wi-tab-scroll {
          scrollbar-width: thin;
          scrollbar-color: rgba(255, 255, 255, 0.22) transparent;
        }
        @keyframes wi-fade-up {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .wi-fade-up {
          animation: wi-fade-up 0.3s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
      `}</style>

      {/* Header Section */}
      <div className="w-full">
        <div className="text-center mb-6 sm:mb-10 px-4">
          <p
            className="text-[var(--primary,#b30437)] text-xs sm:text-sm font-semibold tracking-wider mb-2.5 sm:mb-3"
            role="text"
          >
            INTERNSHIP . GLOBAL JOB OPPORTUNITY
          </p>
          <h2
            id="international-markets-heading"
            className="text-black text-2xl sm:text-3xl md:text-[35px] font-semibold leading-tight pb-[14px] sm:pb-[17px]"
          >
            7 International Markets. 7 Business Culture.
          </h2>
          <p className="text-[#4b5563] [&_strong]:text-[#111827] text-xs sm:text-base max-w-4xl mx-auto">
            <strong>4 Months of your program</strong>, work you inside a real
            company — in <strong>India</strong> or across{" "}
            <strong>6 international markets</strong>. You are{" "}
            <strong>earning while learning</strong>, building a{" "}
            <strong>globally accepted portfolio</strong>.
          </p>
        </div>

        {/* Full-width Stage aligned flush with container edges */}
        <div>
          {/* Horizontal 7-Market Timeline Selector (both mobile & desktop) */}
          <div className="overflow-x-auto scrollbar-none px-2 lg:px-0">
            <div
              className="relative flex min-w-max items-stretch lg:grid lg:grid-cols-7 lg:min-w-0"
              role="tablist"
              aria-label="Select international market"
            >
              <div
                className="absolute top-[13.5px] left-[56px] right-[56px] lg:left-[7.14%] lg:right-[7.14%] h-[1.5px] bg-[#d1d5db] pointer-events-none"
                aria-hidden="true"
              >
                <div
                  className="h-full bg-[linear-gradient(90deg,rgba(179,4,55,0.55),var(--primary,#b30437))] transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              {marketsData.map((market, index) => {
                const isActive = index === activeMarketIndex;
                const isPassed = index < activeMarketIndex;
                return (
                  <button
                    key={market.id}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`market-tab-${market.id}`}
                    aria-selected={isActive}
                    aria-controls={`market-panel-${market.id}`}
                    aria-label={market.location}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => selectMarket(index)}
                    onKeyDown={(e) => handleMarketKeyDown(e, index)}
                    className="group relative flex flex-col items-center gap-2 lg:gap-2.5 min-w-[108px] lg:min-w-0 px-2.5 pt-1 pb-2.5 lg:px-1.5 lg:pt-1 lg:pb-3 bg-transparent border-0 cursor-pointer shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[var(--primary,#000000)] focus-visible:outline-offset-2"
                  >
                    <span
                      className={`relative z-[2] flex items-center justify-center w-5 h-5 rounded-full transition-[transform,box-shadow,background-color] duration-[250ms] ease-in-out ${
                        isActive
                          ? "bg-white shadow-[0_0_0_4px_rgba(179,4,55,0.16),0_0_14px_rgba(179,4,55,0.42)]"
                          : isPassed
                            ? "bg-white shadow-[0_0_0_1px_rgba(179,4,55,0.35)]"
                            : "bg-[#f6f4f2]"
                      }`}
                      aria-hidden="true"
                    >
                      <span
                        className={`rounded-full transition-all duration-[250ms] ease-in-out ${
                          isActive
                            ? "w-2.5 h-2.5 border-0 bg-[var(--primary,#000000)]"
                            : isPassed
                              ? "w-2 h-2 border-0 bg-[rgba(179,4,55,0.72)]"
                              : "w-2 h-2 border-[1.5px] border-[#9ca3af] bg-white group-hover:border-[var(--primary,#000000)] group-hover:bg-[rgba(179,4,55,0.15)]"
                        }`}
                      />
                    </span>

                    <span className="flex items-center gap-1.5 whitespace-nowrap">
                      <Image
                        src={market.flag}
                        alt=""
                        width={17}
                        height={12}
                        unoptimized
                        className={`w-[17px] h-[12px] object-cover border border-black/12 shrink-0 transition-opacity duration-200 ${
                          isActive ? "opacity-100" : "opacity-75 group-hover:opacity-100"
                        }`}
                      />
                      <span
                        className={`text-[11px] font-bold tracking-[0.09em] uppercase transition-colors duration-200 ${
                          isActive
                            ? "text-[var(--primary,#000000)]"
                            : isPassed
                              ? "text-[#374151] group-hover:text-[#111827]"
                              : "text-[#6b7280] group-hover:text-[#111827]"
                        }`}
                      >
                        {market.navLabel}
                      </span>
                    </span>

                    <span
                      className={`absolute bottom-0 left-[14px] right-[14px] h-[2px] bg-[var(--primary,#000000)] origin-center transition-transform duration-[280ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isActive ? "scale-x-100" : "scale-x-0"
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* ─── MOBILE EXPERIENCE (< 1024px): Swipeable Carousel + Compact Panel Below ─── */}
          <div className="block bg-white lg:hidden">
            <div
              ref={mobileCarouselRef}
              className="flex overflow-x-auto snap-x snap-mandatory scrollbar-none w-full [-webkit-overflow-scrolling:touch]"
              role="region"
              aria-label="Swipeable international market slides"
            >
              {marketsData.map((market, idx) => {
                const slideNumber = String(idx + 1).padStart(2, "0");
                const imgSrc = failedImages[market.id]
                  ? market.fallbackImage
                  : market.heroImage;
                return (
                  <div
                    key={market.id}
                    className="relative flex-[0_0_100%] w-full aspect-[16/10] overflow-hidden bg-[#141418] snap-start [scroll-snap-stop:always]"
                  >
                    {!loadedImages[market.id] && (
                      <div className="wi-img-shimmer absolute inset-0 z-0" aria-hidden="true" />
                    )}
                    <Image
                      src={imgSrc}
                      alt={market.heroAlt}
                      fill
                      unoptimized
                      className="w-full h-full object-cover block"
                      style={{
                        objectPosition: market.objectPosition,
                        opacity: loadedImages[market.id] ? 1 : 0,
                      }}
                      loading="eager"
                      onLoad={() => markImageLoaded(market.id)}
                      onError={() => {
                        if (!failedImages[market.id]) {
                          markImageFailed(market.id);
                        } else {
                          markImageLoaded(market.id);
                        }
                      }}
                    />
                    <div
                      className="absolute inset-0 z-[1] bg-[linear-gradient(180deg,rgba(0,0,0,0.28)_0%,rgba(0,0,0,0.22)_35%,rgba(0,0,0,0.85)_100%)]"
                      aria-hidden="true"
                    />
                    <div className="absolute inset-0 z-[2] flex flex-col justify-between py-3 px-3.5 text-white">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 bg-black/45 backdrop-blur-[6px] border border-white/22 py-[3px] px-2 text-[10px] font-bold tracking-[0.1em] uppercase">
                          <Image
                            src={market.flag}
                            alt=""
                            width={16}
                            height={11}
                            unoptimized
                            className="h-[11px] w-[16px] object-cover"
                          />
                          <span>
                            {slideNumber} /{" "}
                            {String(marketsData.length).padStart(2, "0")}
                          </span>
                        </span>
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => stepMarket(-1)}
                            aria-label="Previous market"
                            className="inline-flex items-center justify-center w-7 h-7 border border-white/35 bg-black/45 text-white cursor-pointer"
                          >
                            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                            </svg>
                          </button>
                          <button
                            type="button"
                            onClick={() => stepMarket(1)}
                            aria-label="Next market"
                            className="inline-flex items-center justify-center w-7 h-7 border border-white/35 bg-black/45 text-white cursor-pointer"
                          >
                            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                            </svg>
                          </button>
                        </div>
                      </div>

                      <div>
                        <h3 className="text-[1.5rem] font-bold leading-[1.08] tracking-[-0.02em] m-0 [text-shadow:0_2px_12px_rgba(0,0,0,0.5)]">
                          {market.location}
                        </h3>
                        <p className="text-[12px] leading-[1.38] text-white/92 mt-1 mb-0 line-clamp-2 [text-shadow:0_1px_8px_rgba(0,0,0,0.6)]">
                          {market.headline}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Compact Info Panel below image */}
            <div
              key={`m-${activeMarket.id}`}
              className="wi-fade-up pt-3.5 px-3.5 pb-[18px] bg-white border-t-2 border-[var(--primary,#000000)]"
              role="tabpanel"
              aria-labelledby={`market-tab-${activeMarket.id}`}
            >
              <p className="text-[12.5px] leading-[1.5] text-[#374151] m-0">
                {activeMarket.summary}
              </p>

              {activeMarket.focusTags.length > 0 && (
                <div
                  className="flex flex-nowrap gap-1.5 overflow-x-auto scrollbar-none mt-2.5 pb-0.5 [-webkit-overflow-scrolling:touch]"
                  aria-label={`${activeMarket.location} country focus`}
                >
                  {activeMarket.focusTags.map((tag) => (
                    <span
                      key={tag}
                      className="shrink-0 whitespace-nowrap py-[3px] px-2.5 rounded-full text-[11px] font-semibold bg-[#f2f2f2] text-[#1f2937] border border-[#e5e7eb]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <div
                className="flex flex-nowrap overflow-x-auto scrollbar-none gap-[18px] mt-3.5 border-b border-[#e5e7eb] [-webkit-overflow-scrolling:touch]"
                role="tablist"
                aria-label={`${activeMarket.location} details`}
              >
                {DETAIL_TABS.map((tab) => {
                  const isSubActive = activeDetailTab === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={isSubActive}
                      onClick={() =>
                        setDetailTabForMarket(activeMarket.id, tab.key)
                      }
                      className={`relative shrink-0 whitespace-nowrap bg-transparent border-0 pb-[9px] text-[11px] font-bold tracking-[0.06em] uppercase cursor-pointer after:content-[''] after:absolute after:inset-x-0 after:-bottom-px after:h-[2px] after:bg-[var(--primary,#b30437)] after:origin-left after:transition-transform after:duration-[220ms] after:ease-in-out ${
                        isSubActive
                          ? "text-[var(--primary,#000000)] after:scale-x-100"
                          : "text-[#6b7280] after:scale-x-0"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div
                key={`m-${activeMarket.id}-${activeDetailTab}`}
                className="wi-fade-up mt-3"
                role="tabpanel"
              >
                {renderDetailContent(activeMarket, activeDetailTab, false)}
              </div>

              {activeMarket.researchBasis && (
                <p className="mt-3 mb-0 pt-2.5 border-t border-[#e5e7eb] text-[11px] leading-[1.45] text-[#6b7280]">
                  <strong>Research basis:</strong> {activeMarket.researchBasis}
                </p>
              )}

              {activeMarket.partners.length > 0 && (
                <div className="mt-3 pt-2.5 border-t border-[#e5e7eb]">
                  <p className="text-[10px] font-bold tracking-[0.14em] uppercase text-[#6b7280] m-0 mb-2">
                    Partners
                  </p>
                  <div className="flex flex-nowrap overflow-x-auto scrollbar-none gap-2">
                    {activeMarket.partners.map((partner) => (
                      <div
                        key={partner.name}
                        className="shrink-0 h-8 px-2.5 bg-white border border-[#e5e7eb] flex items-center justify-center"
                        title={partner.name}
                      >
                        <Image
                          src={partner.logo}
                          alt={partner.name}
                          width={84}
                          height={24}
                          className="h-4 w-auto max-w-[72px] object-contain"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* ─── DESKTOP EXPERIENCE (>= 1024px): Two-Column Full-Width Hero ─── */}
          <div
            role="tabpanel"
            id={`market-panel-${activeMarket.id}`}
            aria-labelledby={`market-tab-${activeMarket.id}`}
            className="hidden lg:flex relative w-full h-[500px] min-h-[500px] max-h-[500px] overflow-hidden bg-[#141418]"
          >
            <div className="absolute top-0 inset-x-0 h-[2px] z-20" aria-hidden="true" />

            {!loadedImages[activeMarket.id] && (
              <div className="wi-img-shimmer absolute inset-0 z-0" aria-hidden="true" />
            )}

            {marketsData.map((market, index) => {
              const isActive = index === activeMarketIndex;
              const imgSrc = failedImages[market.id]
                ? market.fallbackImage
                : market.heroImage;
              const isLoaded = !!loadedImages[market.id];
              return (
                <div
                  key={market.id}
                  aria-hidden="true"
                  className="absolute inset-0 z-[1] transition-[opacity,transform] duration-[600ms,900ms] ease-in-out pointer-events-none"
                  style={{
                    opacity: isActive ? 1 : 0,
                    transform: isActive ? "scale(1)" : "scale(1.03)",
                  }}
                >
                  <Image
                    src={imgSrc}
                    alt={isActive ? market.heroAlt : ""}
                    fill
                    unoptimized
                    className="w-full h-full object-cover block transition-opacity duration-[450ms] ease-in-out"
                    style={{
                      objectPosition: market.objectPosition,
                      opacity: isLoaded ? 1 : 0,
                    }}
                    loading="eager"
                    onLoad={() => markImageLoaded(market.id)}
                    onError={() => {
                      if (!failedImages[market.id]) {
                        markImageFailed(market.id);
                      } else {
                        markImageLoaded(market.id);
                      }
                    }}
                  />
                </div>
              );
            })}

            {/* Preserved empty placeholder (original .wi-hero-scrim had an invalid space before parentheses and rendered no overlay) */}
            <div className="absolute inset-0 z-[2] pointer-events-none" aria-hidden="true" />

            <div
              key={activeMarket.id}
              className="relative z-10 w-full h-full grid grid-cols-[minmax(0,40fr)_minmax(0,60fr)] gap-8 py-8 px-9 items-stretch"
            >
              {/* LEFT SIDE: Bottom-left country identity */}
              <div className="wi-fade-up flex flex-col justify-end h-full text-white pb-2.5 pr-3">
                <div>
                  <span>{activeMarket.eyebrow}</span>
                </div>

                <h3 className="font-serif italic text-[clamp(2.25rem,3.6vw,3.5rem)] font-bold tracking-[-0.03em] leading-[1.04] text-white m-0 [text-shadow:0_4px_24px_rgba(0,0,0,0.45)]">
                  {activeMarket.location}
                </h3>
                <p className="pt-2 text-[13.5px] leading-[1.56] text-white/90 max-w-[44ch] m-0 [text-shadow:0_1px_12px_rgba(0,0,0,0.55)]">
                  {activeMarket.summary}
                </p>
              </div>

              {/* RIGHT SIDE: Dark translucent glass panel */}
              <div className="wi-fade-up w-full min-w-0 h-full bg-[linear-gradient(165deg,rgba(22,26,30,0.36)_0%,rgba(16,20,24,0.46)_52%,rgba(12,16,20,0.56)_100%)] backdrop-blur-[14px] backdrop-saturate-150 border border-white/22 shadow-[inset_0_1px_0_rgba(255,255,255,0.22),inset_1px_0_0_rgba(255,255,255,0.08),0_24px_56px_-18px_rgba(0,0,0,0.48)] pt-6 px-7 pb-5 text-white flex flex-col overflow-hidden">
                {activeMarket.focusTags.length > 0 && (
                  <div className="shrink-0">
                    <p className="text-[10.5px] font-bold tracking-[0.16em] uppercase text-white m-0 mb-2">
                      Country Focus
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {activeMarket.focusTags.map((tag) => (
                        <span
                          key={tag}
                          className="py-[3px] px-2.5 text-[11px] font-semibold text-white/92 bg-white/8 border border-white/18 rounded-full whitespace-nowrap"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div
                  className="flex flex-nowrap gap-5 mt-4 border-b border-white/16 shrink-0"
                  role="tablist"
                  aria-label={`${activeMarket.location} details`}
                >
                  {DETAIL_TABS.map((tab) => {
                    const isSubActive = activeDetailTab === tab.key;
                    return (
                      <button
                        key={tab.key}
                        type="button"
                        role="tab"
                        aria-selected={isSubActive}
                        onClick={() =>
                          setDetailTabForMarket(activeMarket.id, tab.key)
                        }
                        className={`relative bg-transparent border-0 pb-2.5 text-[10.5px] font-bold tracking-[0.07em] uppercase whitespace-nowrap cursor-pointer transition-colors duration-200 hover:text-white/92 after:content-[''] after:absolute after:inset-x-0 after:-bottom-px after:h-[2px] after:bg-[var(--primary,#b30437)] after:origin-left after:transition-transform after:duration-[250ms] after:ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isSubActive
                            ? "text-white after:scale-x-100"
                            : "text-white/58 after:scale-x-0"
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                <div
                  key={`${activeMarket.id}-${activeDetailTab}`}
                  className="wi-fade-up wi-tab-scroll mt-3.5 flex-1 min-h-0 overflow-y-auto pr-1"
                  role="tabpanel"
                >
                  {renderDetailContent(activeMarket, activeDetailTab, true)}
                </div>

                {activeMarket.researchBasis && (
                  <p className="mt-2.5 mb-0 pt-2 border-t border-white/12 text-[11px] leading-[1.45] text-white/62 shrink-0">
                    <strong>Research basis:</strong>{" "}
                    {activeMarket.researchBasis}
                  </p>
                )}

                {activeMarket.partners.length > 0 && (
                  <div className="mt-2.5 pt-2.5 border-t border-white/14 shrink-0">
                    <p className="text-[10px] font-bold tracking-[0.16em] uppercase text-white/58 m-0 mb-2">
                      Partners
                    </p>
                    <div className="flex flex-wrap gap-1.5 items-center">
                      {activeMarket.partners.map((partner) => (
                        <div
                          key={partner.name}
                          className="h-[30px] px-2.5 bg-white/96 border border-white/30 flex items-center justify-center transition-[transform,background-color] duration-200 hover:bg-white hover:-translate-y-px"
                          title={partner.name}
                        >
                          <Image
                            src={partner.logo}
                            alt={partner.name}
                            width={84}
                            height={24}
                            className="h-4 w-auto max-w-[72px] object-contain"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default memo(WorldImmersion);
