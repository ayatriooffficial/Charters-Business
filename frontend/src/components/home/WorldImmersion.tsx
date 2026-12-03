"use client";

import { useState, memo, useRef, useEffect } from "react";
import Image from "next/image";
import HighlightText from "../shared/HighlightObserver";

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

const visibleLocations = immersionData.filter(({ location }) => location === "India");
const hasMultipleLocations = visibleLocations.length > 1;
const FALLBACK_IMAGE = "/images/placeholder.webp";

function WorldImmersion() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [offsetPercent, setOffsetPercent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const slidesContainerRef = useRef<HTMLDivElement>(null);

  const handleLocationClick = (index: number) => {
    if (index === activeIndex) return;

    setIsTransitioning(true);
    setTimeout(() => {
      setActiveIndex(index);
      // Reset slider when changing location
      if (slidesContainerRef.current?.parentElement) {
        slidesContainerRef.current.parentElement.scrollLeft = 0;
      }
      setIsTransitioning(false);
    }, 300);
  };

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

  const active = visibleLocations[activeIndex] || visibleLocations[0];

  return (
    <section className="bg-white text-black pt-22 isolate mx-[0%]">
      {/* Header Section */}
      <div className="max-w-[85rem] mx-auto">
        <div className="text-center mb-8 sm:mb-12">
          <p
            className="text-sm font-semibold text-[#B30437] tracking-wider mb-3"
            role="text"
          >
            GLOBAL INTERNSHIP . GLOBAL JOB OPPORTUNITY{" "}
          </p>
          <h2 className="leading-none px-[20px] text-black text-2xl sm:text-3xl md:text-[35px] font-bold pb-[17px]">
            <HighlightText className=" font-bold">
              7 International Markets.
            </HighlightText>
            {" "} 7 Business Culture.
          </h2>
          <p className="text-sm sm:text-base text-gray-600 px-[20px] md:px-[50px] lg:px-[70px]">
            <strong>4 Months of your program</strong>, work you inside a real company — in <strong>India</strong> or across <strong>6 international markets</strong>. You are <strong>earning while learning</strong>, building a <strong>globally accepted portfolio</strong>.
          </p>
        </div>

        <div className="immersion-marquee" role="group" aria-label="Locations">
          <div className={hasMultipleLocations ? "immersion-marquee-track" : "flex justify-center"}>
            {(hasMultipleLocations ? [false, true] : [false]).map((duplicate) => (
              <ul
                key={duplicate ? "duplicate" : "original"}
                className="immersion-marquee-list flex items-center justify-between gap-3 px-1.5 py-2"
                aria-hidden={duplicate || undefined}
              >
                {visibleLocations.map(({ location, flag }, index) => {
                  const isActive = index === activeIndex;

                  return (
                    <li key={location}>
                      <button
                        type="button"
                        tabIndex={duplicate ? -1 : undefined}
                        onMouseDown={duplicate ? (event) => event.preventDefault() : undefined}
                        onClick={() => handleLocationClick(index)}
                        aria-pressed={isActive}
                        className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-3 py-2 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B30437] sm:px-4 ${isActive
                          ? "border-[#B30437]/20 bg-[#B30437]/5 font-semibold text-[#B30437]"
                          : "border-gray-200 bg-white text-[#5f6368] hover:bg-gray-50"
                          }`}
                      >
                        <Image
                          src={flag}
                          alt=""
                          width={28}
                          height={20}
                          className="h-5 w-7 object-cover"
                        />
                        <span>{location}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            ))}
          </div>
        </div>

        <style jsx>{`
          .immersion-marquee {
            overflow: clip;
          }

          .immersion-marquee-track {
            display: grid;
            grid-template-columns: repeat(2, minmax(max-content, 1fr));
            width: max-content;
            min-width: 200%;
            animation: immersion-marquee-scroll 32s linear infinite;
          }

          .immersion-marquee:hover .immersion-marquee-track,
          .immersion-marquee:active .immersion-marquee-track,
          .immersion-marquee:focus-within .immersion-marquee-track {
            animation-play-state: paused;
          }

          /* Return the original controls to normal flow for keyboard navigation. */
          .immersion-marquee:has(:focus-visible) {
            overflow-x: auto;
          }

          .immersion-marquee:has(:focus-visible) .immersion-marquee-track {
            display: flex;
            min-width: 100%;
            animation: none;
          }

          .immersion-marquee:has(:focus-visible) .immersion-marquee-list[aria-hidden] {
            display: none;
          }

          @media (prefers-reduced-motion: reduce) {
            .immersion-marquee {
              overflow-x: auto;
            }

            .immersion-marquee-track {
              display: flex;
              min-width: 100%;
              animation: none;
            }

            .immersion-marquee-list[aria-hidden] {
              display: none;
            }
          }

          @keyframes immersion-marquee-scroll {
            to {
              transform: translateX(-50%);
            }
          }
        `}</style>

        {/* Content Section  */}
        <div className="w-full relative group">
          <div
            className={`transition-opacity duration-300 ${isTransitioning ? "opacity-0" : "opacity-100"
              }`}
          >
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
                      key={`${item.type}-${activeIndex}`}
                      className="flex flex-col shrink-0 lg:shrink bg-white border-r border-t border-gray-200 min-h-[420px] lg:min-h-[480px] w-[85vw] sm:w-[calc(50%-0.25rem)] lg:flex-1 snap-center lg:snap-align-none hover:shadow-sm transition-shadow"
                    >
                      <div className="w-full mb-4 overflow-hidden">
                        <div className="relative w-full h-[150px] bg-gray-50">
                          <Image src={getSafeImageSrc(item.data.imageSrc)}
                            alt={`${item.data.title} — ${item.data.subtitle}`}
                            fill
                            sizes="160px"
                            className="object-cover"
                            loading={activeIndex === 0 && index < 2 ? undefined : "lazy"}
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
