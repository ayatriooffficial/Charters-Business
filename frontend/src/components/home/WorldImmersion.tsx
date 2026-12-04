"use client";

import { useState, memo, useRef, useEffect } from "react";
import HighlightText from "../shared/HighlightObserver";
import Image from "next/image";

const immersionData = [
  {
    location: "India",
    flag: "https://flagcdn.com/w40/in.png", // India
    business: {
      imageSrc: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1786641088/student-impact-on-local-kirana-business_swsax6.avif",
      title: "Accountant & Finance",
      subtitle: "",
      description:
        "FinTech & Digital Payments | Accounting Consulting | Financial Services & Compliance | Global Bookkeeping | Payroll Management | Tax Consulting | SME Finance Departments",
    },
    cultural: {
      imageSrc: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1788558578/charters_digital_marketing_class_zxllnr.avif",
      title: "Digital Growth marketing",
      subtitle: "Republic Day Parade",
      description:
        "Digital Marketing | Product Growth Marketing | Performance Marketing",
    },
    social: {
      imageSrc: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1786641088/student-impact-on-top-company_iyd6xe.avif",
      title: "Work at top 4",
      subtitle: "Rural Development Project",
      description:
        "Understand grassroots development projects | Engage with local community leaders | Analyze rural economic models",
    },
  },
  {
    location: "United States",
    flag: "https://flagcdn.com/w40/us.png", // US
    business: {
      imageSrc: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1786641089/student-internship-at-google_ixdhfk.avif",
      title: "Business Immersions",
      subtitle: "Googleplex",
      description:
        "Explore cutting-edge tech innovation | Understand product development cycles | Observe workplace culture in top tech firms",
    },
    cultural: {
      imageSrc: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1786641089/student-internship-at-gulf-countries_ymutpn.avif",
      title: "Cultural Immersions",
      subtitle: "NASDAQ, NYC",
      description:
        "Witness high-stakes financial moments | Learn about IPO processes | Experience the energy of Wall Street",
    },
    social: {
      imageSrc: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1786641088/student-internship-at-usa-top-ecom-company_iwu8by.avif",
      title: "Social Immersions",
      subtitle: "Silicon Valley Incubators",
      description:
        "Engage with startup accelerators | Study tech-incubator ecosystem models | Connect with social enterprise founders",
    },
  },
  {
    location: "Canada",
    flag: "https://flagcdn.com/w40/ca.png", // Canada
    business: {
      imageSrc: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1786641088/student-impact-on-indian-startup_lqjxss.avif",
      title: "Business Immersions",
      subtitle: "Los Grobo HQ",
      description:
        "Understand agribusiness operations | Learn about large-scale supply chains | Explore innovation in farming technology",
    },
    cultural: {
      imageSrc: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1786641089/student-internship-at-google_ixdhfk.avif",
      title: "Cultural Immersions",
      subtitle: "La Bombonera",
      description:
        "Experience passionate football culture | Engage with local fan traditions | Feel the intensity of live matches",
    },
    social: {
      imageSrc: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1786641088/student-internship-at-usa-top-ecom-company_iwu8by.avif",
      title: "Social Immersions",
      subtitle: "Sustainable Agriculture Labs",
      description:
        "Analyze eco-friendly farming practices | Work with green energy projects | Study sustainability compliance frameworks",
    },
  },
  {
    location: "Saudi Arabia",
    flag: "https://flagcdn.com/w40/sa.png", // Saudi
    business: {
      imageSrc: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1786641088/student-impact-on-indian-startup_lqjxss.avif",
      title: "Business Immersions",
      subtitle: "Dubai World Expo",
      description:
        "Explore global innovation showcases | Understand international trade dynamics | Experience luxury retail ecosystems",
    },
    cultural: {
      imageSrc: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1786641089/student-internship-at-google_ixdhfk.avif",
      title: "Cultural Immersions",
      subtitle: "Desert Safari",
      description:
        "Experience traditional desert life | Enjoy cultural performances and cuisine | Learn Bedouin heritage and customs",
    },
    social: {
      imageSrc: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1786641088/student-internship-at-usa-top-ecom-company_iwu8by.avif",
      title: "Social Immersions",
      subtitle: "Future Cities Projects",
      description:
        "Explore future smart-city concepts | Study sustainable urban planning | Analyze local community integration models",
    },
  },
  {
    location: "Dubai",
    flag: "https://flagcdn.com/w40/ae.png", // Dubai/UAE
    business: {
      imageSrc: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1786641089/student-internship-at-google_ixdhfk.avif",
      title: "Business Immersions",
      subtitle: "Dubai World Expo",
      description:
        "Explore global innovation showcases | Understand international trade dynamics | Experience luxury retail ecosystems",
    },
    cultural: {
      imageSrc: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1786641088/student-impact-on-indian-startup_lqjxss.avif",
      title: "Cultural Immersions",
      subtitle: "Desert Safari",
      description:
        "Experience traditional desert life | Enjoy cultural performances and cuisine | Learn Bedouin heritage and customs",
    },
    social: {
      imageSrc: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1786641088/student-internship-at-usa-top-ecom-company_iwu8by.avif",
      title: "Social Immersions",
      subtitle: "Civic Tech Hubs",
      description:
        "Visit futuristic community spaces | Understand tech-driven civic initiatives | Study startup ecosystem launchpads",
    },
  },
  {
    location: "Qatar",
    flag: "https://flagcdn.com/w40/qa.png", // Qatar
    business: {
      imageSrc: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1786641088/student-impact-on-indian-startup_lqjxss.avif",
      title: "Business Immersions",
      subtitle: "Dubai World Expo",
      description:
        "Explore global innovation showcases | Understand international trade dynamics | Experience luxury retail ecosystems",
    },
    cultural: {
      imageSrc: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1786641088/student-internship-at-usa-top-ecom-company_iwu8by.avif",
      title: "Cultural Immersions",
      subtitle: "Desert Safari",
      description:
        "Experience traditional desert life | Enjoy cultural performances and cuisine | Learn Bedouin heritage and customs",
    },
    social: {
      imageSrc: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1786641088/student-impact-on-top-company_iyd6xe.avif",
      title: "Social Immersions",
      subtitle: "Cultural Heritage Conservation",
      description:
        "Analyze historical site preservation | Engage with heritage foundations | Study tourism's social and economic impact",
    },
  },
  {
    location: "Singapore",
    flag: "https://flagcdn.com/w40/sg.png", // Singapore
    business: {
      imageSrc: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1786641088/student-impact-on-indian-startup_lqjxss.avif",
      title: "Market Research, Branding & Digital Marketing",
      subtitle: "MAS, Singapore",
      description:
        "Learn global financial systems | Explore fintech innovation | Understand regulatory frameworks in banking",
    },
    cultural: {
      imageSrc: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1786641088/student-impact-on-top-company_iyd6xe.avif",
      title: "Cultural Immersions",
      subtitle: "National Day",
      description:
        "Celebrate national identity and unity | Enjoy grand parades and fireworks | Experience multicultural performances",
    },
    social: {
      imageSrc: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1786641088/student-internship-at-usa-top-ecom-company_iwu8by.avif",
      title: "Social Immersions",
      subtitle: "Green Hub Ecosystems",
      description:
        "Explore vertical garden architectures | Study urban sustainability projects | Analyze eco-conscious public policy",
    },
  },
];

const FALLBACK_IMAGE = "/images/placeholder.webp";

function WorldImmersion() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [offsetPercent, setOffsetPercent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const slidesContainerRef = useRef<HTMLDivElement>(null);

  const changeSlide = (direction: number): void => {
    if (isAnimating) return;
    const scrollContainer = slidesContainerRef.current?.parentElement;
    if (!scrollContainer) return;

    setIsAnimating(true);
    const scrollAmount = scrollContainer.clientWidth;
    const targetScroll = scrollContainer.scrollLeft + (direction * scrollAmount);

    scrollContainer.scrollTo({
      left: targetScroll,
      behavior: 'smooth'
    });

    setTimeout(() => {
      setIsAnimating(false);
    }, 500);
  };

  const goToSlide = (n: number): void => {
    if (isAnimating) return;
    const scrollContainer = slidesContainerRef.current?.parentElement;
    if (!scrollContainer) return;

    setIsAnimating(true);
    const targetScroll = n * scrollContainer.clientWidth;

    scrollContainer.scrollTo({
      left: targetScroll,
      behavior: 'smooth'
    });

    setTimeout(() => {
      setIsAnimating(false);
    }, 500);
  };

  useEffect(() => {
    const scrollContainer = slidesContainerRef.current?.parentElement;
    if (!scrollContainer) return;

    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const activeIdx = Math.round(scrollContainer.scrollLeft / scrollContainer.clientWidth);
          setCurrentIndex(activeIdx);
          const newOffset = scrollContainer.scrollLeft > 1 ? (scrollContainer.scrollLeft / scrollContainer.clientWidth) * 100 : 0;
          setOffsetPercent(newOffset);
          ticking = false;
        });
        ticking = true;
      }
    };

    scrollContainer.addEventListener('scroll', handleScroll, { passive: true });
    return () => scrollContainer.removeEventListener('scroll', handleScroll);
  }, []);


  const getSafeImageSrc = (imageSrc: string) => {
    return imageSrc && imageSrc.trim() !== "" ? imageSrc : FALLBACK_IMAGE;
  };

  // All seven markets show the same three India cards.
  const active = immersionData[0];

  return (
    <section className="bg-white text-black pt-22 isolate mx-[0%]">
      {/* Header Section */}
      <div className="max-w-[85rem] mx-auto">
        <div className="text-center mb-8 sm:mb-12">
          <p
            className="text-sm font-semibold text-[#B30437] tracking-wider mb-3"
            role="text"
          >
            INTERNSHIP . GLOBAL JOB OPPORTUNITY
          </p>
          {/* One row everywhere: heading + rolling flag/country + heading.
              CSS animation (not JS interval / reduced-motion gate) so the
              roll runs on desktop and phone alike. */}
          <style>{`
            @keyframes wi-country-roll {
              0%, 9.52% { transform: translateY(0); }
              14.28%, 23.8% { transform: translateY(-1.5em); }
              28.57%, 38.09% { transform: translateY(-3em); }
              42.85%, 52.38% { transform: translateY(-4.5em); }
              57.14%, 66.66% { transform: translateY(-6em); }
              71.42%, 80.95% { transform: translateY(-7.5em); }
              85.71%, 95.23% { transform: translateY(-9em); }
              100% { transform: translateY(-10.5em); }
            }
            .wi-country-roller { animation: wi-country-roll 12.6s ease-in-out infinite; will-change: transform; }
          `}</style>
          <h2 className="flex flex-nowrap items-center justify-center gap-[0.35em] whitespace-nowrap px-2 pb-[17px] font-bold leading-none text-black text-[clamp(0.58rem,2.65vw,2.1875rem)]">
            <span className="font-bold">
              7 International Markets.
            </span>

            <HighlightText>
              <span
                className="inline-block h-[1.5em] overflow-hidden  px-[0.7em] align-middle text-black text-[clamp(0.54rem,2.35vw,1.25rem)]"
                role="img"
                aria-label={`Internship markets: ${immersionData.map((d) => d.location).join(", ")}`}
              >
                <span className="wi-country-roller block" aria-hidden="true">
                  {[...immersionData, immersionData[0]].map(({ location, flag }, i) => (
                    <span key={`${location}-${i}`} className="flex h-[1.5em] items-center justify-center gap-[0.45em] whitespace-nowrap font-bold text-black">
                      <Image src={flag} alt="" width={28} height={20} className="h-[0.95em] w-[1.35em] shrink-0 object-cover" />
                      <span>{location}</span>
                    </span>
                  ))}
                </span>
              </span></HighlightText>
            <span className="text-black">7 Business Culture.</span>
          </h2>
          <p className="text-sm sm:text-base text-gray-600 px-[20px] md:px-[50px] lg:px-[70px]">
            <strong>4 Months of your program</strong>, work you inside a real company — in <strong>India</strong> or across <strong>6 international markets</strong>. You are <strong>earning while learning</strong>, building a <strong>globally accepted portfolio</strong>.
          </p>
        </div>

        {/* Content Section  */}
        <div className="w-full relative group">
          <div>
            <div className="relative w-full">

              <div className="w-full bg-gray-200 overflow-x-auto lg:overflow-x-visible scrollbar-hide snap-x snap-mandatory lg:snap-none scroll-smooth">

                <div
                  ref={slidesContainerRef}
                  className="w-full flex flex-nowrap lg:flex-nowrap justify-start lg:justify-center"
                >
                  {[
                    { type: "biz", data: active.business },
                    { type: "cul", data: active.cultural },
                    { type: "social", data: active.social },
                  ].map((item, index) => (
                    <article
                      key={item.type}
                      className="flex flex-col shrink-0 lg:shrink bg-white border-r border-t border-gray-200 min-h-[420px] lg:min-h-[480px] w-[85vw] sm:w-[calc(50%-0.25rem)] lg:flex-1 snap-center lg:snap-align-none hover:shadow-sm transition-shadow"
                    >
                      <div className="w-full mb-4 overflow-hidden">
                        <div className="relative w-full h-[150px] bg-gray-50">
                          <Image src={getSafeImageSrc(item.data.imageSrc)}
                            alt={`${item.data.title} — ${item.data.subtitle}`}
                            fill
                            sizes="160px"
                            className="object-cover"
                            loading={index < 2 ? undefined : "lazy"}
                            quality={75}
                          />
                        </div>
                      </div>
                      <div className="flex-1 p-4 flex flex-col justify-start">
                        <h3 className="text-xl font-medium text-black mb-2 leading-tight">
                          {item.data.title}
                        </h3>
                        <p className="text-[14px] text-gray-600 mb-2  leading-relaxed">Experience one-on-one mentorship, coaching and guidance from CXOs across industries.</p>

                        <div className="flex flex-col gap-2 mt-2">
                          {item.data.description.split("|").map((point: string, i: number) => (
                            <div key={i} className="flex items-start gap-2">
                              <img
                                loading="lazy" decoding="async"
                                src="/dot-icon.svg"
                                width={16}
                                height={16}
                                alt=""
                                className="w-4 h-4 opacity-[0.5] mt-0.5 flex-shrink-0"
                                aria-hidden="true"
                              />
                              <span className="text-sm text-[#5f6368] font-medium leading-snug">
                                {point.trim()}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>

              </div>

              {/* Navigation Buttons (Visible on Mobile/Tablet if overflow exists) */}
              <div className="lg:hidden">
                <div className="absolute top-1/2 -translate-y-1/2 left-2 sm:left-0 z-20">
                  {offsetPercent > 0 && (
                    <button
                      onClick={() => changeSlide(-1)}
                      disabled={isAnimating}
                      className="w-10 h-10 rounded-full bg-[#B30437] text-white shadow-lg flex items-center justify-center transition-opacity"
                      aria-label="Previous slide"
                      type="button"
                    >
                      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  )}
                </div>
                <div className="absolute top-1/2 -translate-y-1/2 right-2 sm:right-0 z-20">
                  {currentIndex < 2 && (
                    <button
                      onClick={() => changeSlide(1)}
                      disabled={isAnimating}
                      className="w-10 h-10 rounded-full bg-[#B30437] text-white shadow-lg flex items-center justify-center transition-opacity"
                      aria-label="Next slide"
                      type="button"
                    >
                      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  )}
                </div>

                {/* Dots */}
                <div className="flex justify-center gap-2 mt-4">
                  {[0, 1, 2].map((idx) => (
                    <button
                      key={idx}
                      onClick={() => goToSlide(idx)}
                      type="button"
                      className={`w-2 h-2 rounded-full transition-all ${currentIndex === idx ? "bg-[#B30437] w-4" : "bg-gray-300"
                        }`}
                      aria-label={`Go to slide ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default memo(WorldImmersion);
