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
      "Purchase and sales invoice processing.",
      "Accounts payable and receivable management.",
      "Bank reconciliation and ledger scrutiny.",
      "GST transaction classification and reconciliation.",
      "TDS/TCS working papers and compliance preparation.",
      "Payroll calculations and expense reporting.",
      "Monthly financial statements and MIS reports.",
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
    const emptyClass = isDark ? "wi-empty-state" : "wi-empty-state-light";
    const listClass = isDark ? "wi-list" : "wi-list-light";
    const itemClass = isDark ? "wi-item" : "wi-item-light";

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
              <span className="wi-bullet" aria-hidden="true" />
              <span className={isDark ? "wi-item-desc" : "wi-item-desc-light"}>
                {point}
              </span>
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
              <span className="wi-bullet" aria-hidden="true" />
              <span className={isDark ? "wi-item-desc" : "wi-item-desc-light"}>
                <strong className={isDark ? "wi-item-title" : "wi-item-title-light"}>
                  {cs.company}:
                </strong>{" "}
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
      <div className="wi-intern-wrap">
        <p className={isDark ? "wi-subhead" : "wi-subhead-light"}>
          Potential roles:
        </p>
        <ul className={listClass} role="list">
          {market.internshipRoles.map((role) => (
            <li key={role} className={itemClass}>
              <span className="wi-bullet" aria-hidden="true" />
              <span className={isDark ? "wi-item-desc" : "wi-item-desc-light"}>
                {role}
              </span>
            </li>
          ))}
        </ul>
        {market.careerPathway && (
          <div className={isDark ? "wi-pathway-box" : "wi-pathway-box-light"}>
            <span className={isDark ? "wi-pathway-label" : "wi-pathway-label-light"}>
              Career pathway:{" "}
            </span>
            <span className={isDark ? "wi-pathway-text" : "wi-pathway-text-light"}>
              {market.careerPathway}
            </span>
          </div>
        )}
      </div>
    );
  };

  return (
    <section
      className="wi-section"
      aria-labelledby="international-markets-heading"
    >
      <style>{`
        .wi-section {
          background-color: #ffffff;
          color: #111827;
          padding-top: 48px;
          padding-bottom: 40px;
          isolation: isolate;
          overflow-x: clip;
        }
        @media (min-width: 768px) {
          .wi-section {
            padding-top: 72px;
            padding-bottom: 56px;
          }
        }

        .wi-eyebrow-main { color: var(--primary, #b30437); }
        .wi-heading-main { color: #000000; }
        .wi-intro-main { color: #4b5563; }
        .wi-intro-main strong { color: #111827; }

        /* Full-width stage aligned flush with container borders (matches FacultyModel) */
        .wi-stage {
          background-color: #f6f4f2;
          background-image:
            radial-gradient(circle at 50% 0%, rgba(179, 4, 55, 0.03) 0%, transparent 55%),
            linear-gradient(to right, rgba(0, 0, 0, 0.04) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 0, 0, 0.04) 1px, transparent 1px);
          background-size: 100% 100%, 40px 40px, 40px 40px;
          border-top: 1px solid #e5e7eb;
          border-bottom: 1px solid #e5e7eb;
          padding: 16px 0 0;
        }
        @media (min-width: 1024px) {
          .wi-stage {
            padding: 28px 0 0;
          }
        }

        /* Horizontal timeline country selector */
        .wi-rail-scroll {
          overflow-x: auto;
          scrollbar-width: none;
          -ms-overflow-style: none;
          margin-bottom: 12px;
          padding: 0 8px;
        }
        @media (min-width: 1024px) {
          .wi-rail-scroll {
            margin-bottom: 20px;
            padding: 0;
          }
        }
        .wi-rail-scroll::-webkit-scrollbar { display: none; }

        .wi-rail {
          position: relative;
          display: flex;
          min-width: max-content;
          align-items: stretch;
        }
        @media (min-width: 1024px) {
          .wi-rail {
            display: grid;
            grid-template-columns: repeat(7, minmax(0, 1fr));
            min-width: 0;
          }
        }

        .wi-rail-track {
          position: absolute;
          top: 13.5px;
          left: 56px;
          right: 56px;
          height: 1.5px;
          background: #d1d5db;
          pointer-events: none;
        }
        @media (min-width: 1024px) {
          .wi-rail-track {
            left: 7.14%;
            right: 7.14%;
          }
        }

        .wi-rail-fill {
          height: 100%;
          background: linear-gradient(90deg, rgba(179, 4, 55, 0.55), var(--primary, #b30437));
          transition: width 0.5s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .wi-market-tab {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          min-width: 108px;
          padding: 4px 10px 10px;
          background: transparent;
          border: 0;
          cursor: pointer;
          flex-shrink: 0;
          transition: color 0.2s ease;
        }
        @media (min-width: 1024px) {
          .wi-market-tab {
            min-width: 0;
            gap: 10px;
            padding: 4px 6px 12px;
          }
        }
        .wi-market-tab:focus-visible {
          outline: 2px solid var(--primary, #b30437);
          outline-offset: 2px;
        }

        .wi-dot-wrap {
          position: relative;
          z-index: 2;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 20px;
          height: 20px;
          border-radius: 9999px;
          background: #f6f4f2;
          transition: transform 0.25s ease, box-shadow 0.25s ease, background 0.25s ease;
        }
        .wi-dot-wrap.is-active {
          background: #ffffff;
          box-shadow: 0 0 0 4px rgba(179, 4, 55, 0.16), 0 0 14px rgba(179, 4, 55, 0.42);
        }
        .wi-dot-wrap.is-passed {
          background: #ffffff;
          box-shadow: 0 0 0 1px rgba(179, 4, 55, 0.35);
        }
        .wi-dot {
          width: 8px;
          height: 8px;
          border-radius: 9999px;
          border: 1.5px solid #9ca3af;
          background: #ffffff;
          transition: all 0.25s ease;
        }
        .wi-market-tab:hover .wi-dot {
          border-color: var(--primary, #b30437);
          background: rgba(179, 4, 55, 0.15);
        }
        .wi-dot-wrap.is-passed .wi-dot {
          border: 0;
          background: rgba(179, 4, 55, 0.72);
        }
        .wi-dot-wrap.is-active .wi-dot {
          width: 10px;
          height: 10px;
          border: 0;
          background: var(--primary, #b30437);
        }

        .wi-tab-label-row {
          display: flex;
          align-items: center;
          gap: 6px;
          white-space: nowrap;
        }
        .wi-tab-flag {
          width: 17px;
          height: 12px;
          object-fit: cover;
          border: 1px solid rgba(0, 0, 0, 0.12);
          opacity: 0.75;
          flex-shrink: 0;
          transition: opacity 0.2s ease;
        }
        .wi-market-tab.is-active .wi-tab-flag,
        .wi-market-tab:hover .wi-tab-flag { opacity: 1; }

        .wi-tab-label {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.09em;
          text-transform: uppercase;
          color: #6b7280;
          transition: color 0.2s ease;
        }
        .wi-market-tab.is-passed .wi-tab-label { color: #374151; }
        .wi-market-tab:hover .wi-tab-label { color: #111827; }
        .wi-market-tab.is-active .wi-tab-label { color: var(--primary, #b30437); }

        .wi-tab-underline {
          position: absolute;
          bottom: 0;
          left: 14px;
          right: 14px;
          height: 2px;
          background: var(--primary, #b30437);
          transform: scaleX(0);
          transform-origin: center;
          transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .wi-market-tab.is-active .wi-tab-underline { transform: scaleX(1); }

        /* ─── MOBILE CAROUSEL & COMPACT PANEL (< 1024px) ─── */
        .wi-mobile-wrap {
          display: block;
          background: #ffffff;
        }
        @media (min-width: 1024px) {
          .wi-mobile-wrap { display: none; }
        }

        .wi-mobile-carousel {
          display: flex;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          scrollbar-width: none;
          -ms-overflow-style: none;
          width: 100%;
          -webkit-overflow-scrolling: touch;
        }
        .wi-mobile-carousel::-webkit-scrollbar { display: none; }

        .wi-mobile-slide {
          position: relative;
          flex: 0 0 100%;
          width: 100%;
          aspect-ratio: 16 / 10;
          overflow: hidden;
          background: #141418;
          scroll-snap-align: start;
          scroll-snap-stop: always;
        }
        .wi-mobile-slide-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .wi-mobile-slide-scrim {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            rgba(0, 0, 0, 0.28) 0%,
            rgba(0, 0, 0, 0.22) 35%,
            rgba(0, 0, 0, 0.85) 100%
          );
          z-index: 1;
        }
        .wi-mobile-slide-overlay {
          position: absolute;
          inset: 0;
          z-index: 2;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 12px 14px;
          color: #ffffff;
        }
        .wi-mobile-top-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
        }
        .wi-mobile-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: rgba(0, 0, 0, 0.45);
          backdrop-filter: blur(6px);
          border: 1px solid rgba(255, 255, 255, 0.22);
          padding: 3px 8px;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }
        .wi-mobile-nav-arrows {
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }
        .wi-mobile-arrow {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 28px;
          height: 28px;
          border: 1px solid rgba(255, 255, 255, 0.35);
          background: rgba(0, 0, 0, 0.45);
          color: #ffffff;
          cursor: pointer;
        }
        .wi-mobile-title {
          font-size: 1.5rem;
          font-weight: 700;
          line-height: 1.08;
          letter-spacing: -0.02em;
          margin: 0;
          text-shadow: 0 2px 12px rgba(0, 0, 0, 0.5);
        }
        .wi-mobile-headline {
          font-size: 12px;
          line-height: 1.38;
          color: rgba(255, 255, 255, 0.92);
          margin: 4px 0 0;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          text-shadow: 0 1px 8px rgba(0, 0, 0, 0.6);
        }

        /* Compact info panel placed cleanly BELOW the image */
        .wi-mobile-panel {
          padding: 14px 14px 18px;
          background: #ffffff;
          border-top: 2px solid var(--primary, #b30437);
        }
        .wi-mobile-summary {
          font-size: 12.5px;
          line-height: 1.5;
          color: #374151;
          margin: 0;
        }

        /* Compact single-row horizontal scrollable focus tags */
        .wi-tags-row {
          display: flex;
          flex-wrap: nowrap;
          gap: 6px;
          overflow-x: auto;
          scrollbar-width: none;
          -ms-overflow-style: none;
          margin-top: 10px;
          padding-bottom: 2px;
          -webkit-overflow-scrolling: touch;
        }
        .wi-tags-row::-webkit-scrollbar { display: none; }
        .wi-tag-light {
          flex-shrink: 0;
          white-space: nowrap;
          padding: 3px 10px;
          border-radius: 9999px;
          font-size: 11px;
          font-weight: 600;
          background: #f2f2f2;
          color: #1f2937;
          border: 1px solid #e5e7eb;
        }

        /* Mobile tabs: ONE horizontally scrollable row */
        .wi-mobile-subtabs {
          display: flex;
          flex-wrap: nowrap;
          overflow-x: auto;
          scrollbar-width: none;
          -ms-overflow-style: none;
          gap: 18px;
          margin-top: 14px;
          border-bottom: 1px solid #e5e7eb;
          -webkit-overflow-scrolling: touch;
        }
        .wi-mobile-subtabs::-webkit-scrollbar { display: none; }
        .wi-mobile-subtab {
          position: relative;
          flex-shrink: 0;
          white-space: nowrap;
          background: transparent;
          border: 0;
          padding: 0 0 9px;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: #6b7280;
          cursor: pointer;
        }
        .wi-mobile-subtab.is-active { color: var(--primary, #b30437); }
        .wi-mobile-subtab::after {
          content: "";
          position: absolute;
          left: 0;
          right: 0;
          bottom: -1px;
          height: 2px;
          background: var(--primary, #b30437);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.22s ease;
        }
        .wi-mobile-subtab.is-active::after { transform: scaleX(1); }

        .wi-mobile-tab-body {
          margin-top: 12px;
        }
        .wi-list-light {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 7px;
        }
        .wi-item-light {
          display: flex;
          align-items: flex-start;
          gap: 8px;
          font-size: 12.5px;
          line-height: 1.45;
        }
        .wi-item-title-light {
          font-weight: 700;
          color: #111827;
        }
        .wi-item-desc-light { color: #374151; }
        .wi-subhead-light {
          font-size: 11.5px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: #111827;
          margin: 0 0 8px;
        }
        .wi-pathway-box-light {
          margin-top: 12px;
          padding: 9px 11px;
          background: #f6f4f2;
          border-left: 3px solid var(--primary, #b30437);
          font-size: 12px;
          line-height: 1.48;
        }
        .wi-pathway-label-light {
          font-weight: 700;
          color: #111827;
        }
        .wi-pathway-text-light { color: #374151; }
        .wi-empty-state-light {
          border: 1px dashed #d1d5db;
          background: #f9fafb;
          padding: 12px 14px;
          font-size: 12.5px;
          line-height: 1.5;
          color: #4b5563;
        }
        .wi-research-light {
          margin: 12px 0 0;
          padding-top: 10px;
          border-top: 1px solid #e5e7eb;
          font-size: 11px;
          line-height: 1.45;
          color: #6b7280;
        }
        .wi-partners-mobile {
          margin-top: 12px;
          padding-top: 10px;
          border-top: 1px solid #e5e7eb;
        }
        .wi-partners-label-light {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #6b7280;
          margin: 0 0 8px;
        }
        .wi-partners-row-mobile {
          display: flex;
          flex-wrap: nowrap;
          overflow-x: auto;
          scrollbar-width: none;
          gap: 8px;
        }
        .wi-partners-row-mobile::-webkit-scrollbar { display: none; }
        .wi-partner-tile-light {
          flex-shrink: 0;
          height: 32px;
          padding: 0 10px;
          background: #ffffff;
          border: 1px solid #e5e7eb;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* ─── DESKTOP HERO SHOWCASE (>= 1024px, edge-to-edge) ─── */
        .wi-desktop-hero { display: none; }
        @media (min-width: 1024px) {
          .wi-desktop-hero { display: flex; }
        }

        .wi-hero-card {
          position: relative;
          width: 100%;
          height: 620px;
          min-height: 620px;
          max-height: 620px;
          overflow: hidden;
          background: #141418;
          border-top: 1px solid rgba(0, 0, 0, 0.12);
        }

        .wi-hero-topline {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          z-index: 20;
          background: linear-gradient(90deg, var(--primary, #b30437) 0%, rgba(179, 4, 55, 0.35) 55%, transparent 100%);
        }

        @keyframes wi-shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
        .wi-img-shimmer {
          position: absolute;
          inset: 0;
          z-index: 0;
          background: linear-gradient(110deg, #16161b 20%, #23232b 45%, #16161b 70%);
          background-size: 200% 100%;
          animation: wi-shimmer 1.8s linear infinite;
        }

        .wi-hero-bg-layer {
          position: absolute;
          inset: 0;
          z-index: 1;
          transition: opacity 0.6s ease, transform 0.9s ease;
          pointer-events: none;
        }
        .wi-hero-bg-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: opacity 0.45s ease;
        }

        .wi-hero-scrim {
          position: absolute;
          inset: 0;
          z-index: 2;
          background: linear-gradient(
            90deg,
            rgba(0, 0, 0, 0.82) 0%,
            rgba(0, 0, 0, 0.48) 38%,
            rgba(0, 0, 0, 0.22) 58%,
            rgba(0, 0, 0, 0.45) 100%
          );
        }

        /* 2-column layout: 40fr left / 60fr right */
        .wi-hero-grid {
          position: relative;
          z-index: 10;
          width: 100%;
          height: 100%;
          display: grid;
          grid-template-columns: minmax(0, 40fr) minmax(0, 60fr);
          gap: 32px;
          padding: 32px 36px;
          align-items: stretch;
        }

        .wi-left-col {
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          height: 100%;
          color: #ffffff;
          padding-bottom: 10px;
          padding-right: 12px;
        }

        .wi-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.88);
          margin-bottom: 12px;
          text-shadow: 0 1px 10px rgba(0, 0, 0, 0.55);
        }
        .wi-eyebrow-flag {
          width: 20px;
          height: 14px;
          object-fit: cover;
          border: 1px solid rgba(255, 255, 255, 0.35);
          flex-shrink: 0;
        }

        .wi-market-title {
          font-size: clamp(2.25rem, 3.6vw, 3.5rem);
          font-weight: 700;
          letter-spacing: -0.03em;
          line-height: 1.04;
          color: #ffffff;
          margin: 0;
          text-shadow: 0 4px 24px rgba(0, 0, 0, 0.45);
        }

        .wi-market-headline {
          font-size: 15.5px;
          font-weight: 600;
          line-height: 1.4;
          color: #ffffff;
          margin: 12px 0 0;
          max-width: 40ch;
          text-shadow: 0 1px 10px rgba(0, 0, 0, 0.55);
        }

        .wi-accent-rule {
          display: block;
          width: 48px;
          height: 3px;
          background: var(--primary, #b30437);
          margin: 14px 0;
        }

        .wi-market-summary {
          font-size: 13.5px;
          line-height: 1.56;
          color: rgba(255, 255, 255, 0.9);
          max-width: 44ch;
          margin: 0;
          text-shadow: 0 1px 12px rgba(0, 0, 0, 0.55);
        }

        .wi-stepper {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-top: 20px;
        }
        .wi-step-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 34px;
          height: 34px;
          border: 1px solid rgba(255, 255, 255, 0.32);
          background: rgba(0, 0, 0, 0.36);
          backdrop-filter: blur(6px);
          color: #ffffff;
          cursor: pointer;
          transition: background 0.2s ease, border-color 0.2s ease;
        }
        .wi-step-btn:hover {
          background: var(--primary, #b30437);
          border-color: var(--primary, #b30437);
        }
        .wi-step-count {
          font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
          font-size: 12px;
          letter-spacing: 0.14em;
          color: rgba(255, 255, 255, 0.85);
          user-select: none;
        }

        /* Right column: dark translucent glass panel */
        .wi-glass-panel {
          width: 100%;
          min-width: 0;
          height: 100%;
          background: rgba(18, 18, 22, 0.78);
          backdrop-filter: blur(18px) saturate(120%);
          -webkit-backdrop-filter: blur(18px) saturate(120%);
          border: 1px solid rgba(255, 255, 255, 0.16);
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.18), 0 24px 56px -18px rgba(0, 0, 0, 0.55);
          padding: 24px 28px 20px;
          color: #ffffff;
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }
        @media (min-width: 1024px) {
          .wi-glass-panel {
            background: linear-gradient(
              165deg,
              rgba(22, 26, 30, 0.36) 0%,
              rgba(16, 20, 24, 0.46) 52%,
              rgba(12, 16, 20, 0.56) 100%
            );
            backdrop-filter: blur(14px) saturate(150%);
            -webkit-backdrop-filter: blur(14px) saturate(150%);
            border: 1px solid rgba(255, 255, 255, 0.22);
            box-shadow:
              inset 0 1px 0 rgba(255, 255, 255, 0.22),
              inset 1px 0 0 rgba(255, 255, 255, 0.08),
              0 24px 56px -18px rgba(0, 0, 0, 0.48);
            text-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);
          }
        }

        .wi-focus-block { flex-shrink: 0; }
        .wi-focus-label {
          font-size: 10.5px;
          font-weight: 700;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #f08ba3;
          margin: 0 0 8px;
        }
        .wi-tags-wrap-dark {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }
        .wi-tag-dark {
          padding: 3px 10px;
          font-size: 11px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.92);
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.18);
          border-radius: 9999px;
          white-space: nowrap;
        }

        .wi-subtabs {
          display: flex;
          flex-wrap: nowrap;
          gap: 20px;
          margin-top: 16px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.16);
          flex-shrink: 0;
        }
        .wi-subtab {
          position: relative;
          background: transparent;
          border: 0;
          padding: 0 0 10px;
          font-size: 10.5px;
          font-weight: 700;
          letter-spacing: 0.07em;
          text-transform: uppercase;
          white-space: nowrap;
          color: rgba(255, 255, 255, 0.58);
          cursor: pointer;
          transition: color 0.2s ease;
        }
        .wi-subtab:hover { color: rgba(255, 255, 255, 0.92); }
        .wi-subtab.is-active { color: #ffffff; }
        .wi-subtab::after {
          content: "";
          position: absolute;
          left: 0;
          right: 0;
          bottom: -1px;
          height: 2px;
          background: var(--primary, #b30437);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .wi-subtab.is-active::after { transform: scaleX(1); }

        .wi-tab-body {
          margin-top: 14px;
          flex: 1 1 auto;
          min-height: 0;
          overflow-y: auto;
          padding-right: 4px;
          scrollbar-width: thin;
          scrollbar-color: rgba(255, 255, 255, 0.22) transparent;
        }

        .wi-list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .wi-item {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 13px;
          line-height: 1.48;
        }
        .wi-bullet {
          width: 5px;
          height: 5px;
          margin-top: 7px;
          background: var(--primary, #b30437);
          transform: rotate(45deg);
          flex-shrink: 0;
        }
        .wi-item-title {
          font-weight: 700;
          color: #ffffff;
        }
        .wi-item-desc { color: rgba(255, 255, 255, 0.86); }
        .wi-subhead {
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: rgba(255, 255, 255, 0.92);
          margin: 0 0 8px;
        }
        .wi-pathway-box {
          margin-top: 12px;
          padding: 10px 12px;
          background: rgba(179, 4, 55, 0.16);
          border-left: 3px solid var(--primary, #b30437);
          font-size: 12.5px;
          line-height: 1.48;
        }
        .wi-pathway-label {
          font-weight: 700;
          color: #ffffff;
        }
        .wi-pathway-text { color: rgba(255, 255, 255, 0.92); }

        .wi-empty-state {
          border: 1px dashed rgba(255, 255, 255, 0.22);
          background: rgba(255, 255, 255, 0.05);
          padding: 16px 18px;
          font-size: 13px;
          line-height: 1.55;
          color: rgba(255, 255, 255, 0.78);
        }
        .wi-empty-state strong { color: #ffffff; }

        .wi-research-dark {
          margin: 10px 0 0;
          padding-top: 8px;
          border-top: 1px solid rgba(255, 255, 255, 0.12);
          font-size: 11px;
          line-height: 1.45;
          color: rgba(255, 255, 255, 0.62);
          flex-shrink: 0;
        }

        .wi-partners {
          margin-top: 10px;
          padding-top: 10px;
          border-top: 1px solid rgba(255, 255, 255, 0.14);
          flex-shrink: 0;
        }
        .wi-partners-label {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.58);
          margin: 0 0 8px;
        }
        .wi-partners-row {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          align-items: center;
        }
        .wi-partner-tile {
          height: 30px;
          padding: 0 10px;
          background: rgba(255, 255, 255, 0.96);
          border: 1px solid rgba(255, 255, 255, 0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.2s ease, background 0.2s ease;
        }
        .wi-partner-tile:hover {
          background: #ffffff;
          transform: translateY(-1px);
        }
        .wi-partner-img {
          height: 16px;
          width: auto;
          max-width: 72px;
          object-fit: contain;
        }

        @keyframes wi-fade-up {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .wi-fade-up { animation: wi-fade-up 0.3s cubic-bezier(0.22, 1, 0.36, 1) both; }
      `}</style>

      {/* Header Section */}
      <div className="w-full">
        <div className="text-center mb-6 sm:mb-10 px-4">
          <p
            className="wi-eyebrow-main text-xs sm:text-sm font-semibold tracking-wider mb-2.5 sm:mb-3"
            role="text"
          >
            INTERNSHIP . GLOBAL JOB OPPORTUNITY
          </p>
          <h2
            id="international-markets-heading"
            className="wi-heading-main text-2xl sm:text-3xl md:text-[35px] font-semibold leading-tight pb-[14px] sm:pb-[17px]"
          >
            7 International Markets. 7 Business Culture.
          </h2>
          <p className="wi-intro-main text-xs sm:text-base max-w-4xl mx-auto">
            <strong>4 Months of your program</strong>, work you inside a real
            company — in <strong>India</strong> or across{" "}
            <strong>6 international markets</strong>. You are{" "}
            <strong>earning while learning</strong>, building a{" "}
            <strong>globally accepted portfolio</strong>.
          </p>
        </div>

        {/* Full-width Stage aligned flush with container edges */}
        <div className="wi-stage">
          {/* Horizontal 7-Market Timeline Selector (both mobile & desktop) */}
          <div className="wi-rail-scroll">
            <div
              className="wi-rail"
              role="tablist"
              aria-label="Select international market"
            >
              <div className="wi-rail-track" aria-hidden="true">
                <div
                  className="wi-rail-fill"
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
                    className={`wi-market-tab${isActive ? " is-active" : ""}${isPassed ? " is-passed" : ""}`}
                  >
                    <span
                      className={`wi-dot-wrap${isActive ? " is-active" : ""}${isPassed ? " is-passed" : ""}`}
                      aria-hidden="true"
                    >
                      <span className="wi-dot" />
                    </span>

                    <span className="wi-tab-label-row">
                      <Image
                        src={market.flag}
                        alt=""
                        width={17}
                        height={12}
                        unoptimized
                        className="wi-tab-flag"
                      />
                      <span className="wi-tab-label">{market.navLabel}</span>
                    </span>

                    <span className="wi-tab-underline" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* ─── MOBILE EXPERIENCE (< 1024px): Swipeable Carousel + Compact Panel Below ─── */}
          <div className="wi-mobile-wrap">
            <div
              ref={mobileCarouselRef}
              className="wi-mobile-carousel"
              role="region"
              aria-label="Swipeable international market slides"
            >
              {marketsData.map((market, idx) => {
                const slideNumber = String(idx + 1).padStart(2, "0");
                const imgSrc = failedImages[market.id]
                  ? market.fallbackImage
                  : market.heroImage;
                return (
                  <div key={market.id} className="wi-mobile-slide">
                    {!loadedImages[market.id] && (
                      <div className="wi-img-shimmer" aria-hidden="true" />
                    )}
                    <Image
                      src={imgSrc}
                      alt={market.heroAlt}
                      fill
                      unoptimized
                      className="wi-mobile-slide-img"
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
                    <div className="wi-mobile-slide-scrim" aria-hidden="true" />
                    <div className="wi-mobile-slide-overlay">
                      <div className="wi-mobile-top-row">
                        <span className="wi-mobile-badge">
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
                        <div className="wi-mobile-nav-arrows">
                          <button
                            type="button"
                            onClick={() => stepMarket(-1)}
                            aria-label="Previous market"
                            className="wi-mobile-arrow"
                          >
                            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                            </svg>
                          </button>
                          <button
                            type="button"
                            onClick={() => stepMarket(1)}
                            aria-label="Next market"
                            className="wi-mobile-arrow"
                          >
                            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                            </svg>
                          </button>
                        </div>
                      </div>

                      <div>
                        <h3 className="wi-mobile-title">{market.location}</h3>
                        <p className="wi-mobile-headline">{market.headline}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Compact Info Panel below image */}
            <div
              key={`m-${activeMarket.id}`}
              className="wi-mobile-panel wi-fade-up"
              role="tabpanel"
              aria-labelledby={`market-tab-${activeMarket.id}`}
            >
              <p className="wi-mobile-summary">{activeMarket.summary}</p>

              {activeMarket.focusTags.length > 0 && (
                <div
                  className="wi-tags-row"
                  aria-label={`${activeMarket.location} country focus`}
                >
                  {activeMarket.focusTags.map((tag) => (
                    <span key={tag} className="wi-tag-light">
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <div
                className="wi-mobile-subtabs"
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
                      className={`wi-mobile-subtab${isSubActive ? " is-active" : ""}`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div
                key={`m-${activeMarket.id}-${activeDetailTab}`}
                className="wi-mobile-tab-body wi-fade-up"
                role="tabpanel"
              >
                {renderDetailContent(activeMarket, activeDetailTab, false)}
              </div>

              {activeMarket.researchBasis && (
                <p className="wi-research-light">
                  <strong>Research basis:</strong> {activeMarket.researchBasis}
                </p>
              )}

              {activeMarket.partners.length > 0 && (
                <div className="wi-partners-mobile">
                  <p className="wi-partners-label-light">Partners</p>
                  <div className="wi-partners-row-mobile">
                    {activeMarket.partners.map((partner) => (
                      <div
                        key={partner.name}
                        className="wi-partner-tile-light"
                        title={partner.name}
                      >
                        <Image
                          src={partner.logo}
                          alt={partner.name}
                          width={84}
                          height={24}
                          className="wi-partner-img"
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
            className="wi-desktop-hero wi-hero-card"
          >
            <div className="wi-hero-topline" aria-hidden="true" />

            {!loadedImages[activeMarket.id] && (
              <div className="wi-img-shimmer" aria-hidden="true" />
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
                  className="wi-hero-bg-layer"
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
                    className="wi-hero-bg-img"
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

            <div className="wi-hero-scrim" aria-hidden="true" />

            <div key={activeMarket.id} className="wi-hero-grid">
              {/* LEFT SIDE: Bottom-left country identity */}
              <div className="wi-left-col wi-fade-up">
                <div className="wi-eyebrow">
                  <Image
                    src={activeMarket.flag}
                    alt=""
                    width={20}
                    height={14}
                    unoptimized
                    className="wi-eyebrow-flag"
                  />
                  <span>{activeMarket.eyebrow}</span>
                </div>

                <h3 className="wi-market-title">{activeMarket.location}</h3>
                <p className="wi-market-headline">{activeMarket.headline}</p>
                <span className="wi-accent-rule" aria-hidden="true" />
                <p className="wi-market-summary">{activeMarket.summary}</p>

                <div className="wi-stepper">
                  <button
                    type="button"
                    onClick={() => stepMarket(-1)}
                    aria-label="Previous market"
                    className="wi-step-btn"
                  >
                    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <span className="wi-step-count">
                    {activeNumber} /{" "}
                    {String(marketsData.length).padStart(2, "0")}
                  </span>
                  <button
                    type="button"
                    onClick={() => stepMarket(1)}
                    aria-label="Next market"
                    className="wi-step-btn"
                  >
                    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* RIGHT SIDE: Dark translucent glass panel */}
              <div className="wi-glass-panel wi-fade-up">
                {activeMarket.focusTags.length > 0 && (
                  <div className="wi-focus-block">
                    <p className="wi-focus-label">Country Focus</p>
                    <div className="wi-tags-wrap-dark">
                      {activeMarket.focusTags.map((tag) => (
                        <span key={tag} className="wi-tag-dark">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div
                  className="wi-subtabs"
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
                        className={`wi-subtab${isSubActive ? " is-active" : ""}`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                <div
                  key={`${activeMarket.id}-${activeDetailTab}`}
                  className="wi-tab-body wi-fade-up"
                  role="tabpanel"
                >
                  {renderDetailContent(activeMarket, activeDetailTab, true)}
                </div>

                {activeMarket.researchBasis && (
                  <p className="wi-research-dark">
                    <strong>Research basis:</strong>{" "}
                    {activeMarket.researchBasis}
                  </p>
                )}

                {activeMarket.partners.length > 0 && (
                  <div className="wi-partners">
                    <p className="wi-partners-label">Partners</p>
                    <div className="wi-partners-row">
                      {activeMarket.partners.map((partner) => (
                        <div
                          key={partner.name}
                          className="wi-partner-tile"
                          title={partner.name}
                        >
                          <Image
                            src={partner.logo}
                            alt={partner.name}
                            width={84}
                            height={24}
                            className="wi-partner-img"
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
