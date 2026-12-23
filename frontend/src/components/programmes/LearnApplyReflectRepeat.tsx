"use client";

import React, { useState, useRef, useEffect } from "react";
import { LearnApplyData } from "@/data/programmes";
import HighlightText from "../shared/HighlightObserver";
import { boldText } from "@/lib/boldText";

interface LearnApplyReflectRepeatProps {
  data: LearnApplyData;
}

const LearnApplyReflectRepeat: React.FC<LearnApplyReflectRepeatProps> = ({
  data,
}) => {
  const [activeCategory, setActiveCategory] = useState(
    data.categories[0]?.id || "",
  );
  const [showLeftButton, setShowLeftButton] = useState(false);
  const [showRightButton, setShowRightButton] = useState(true);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const checkScrollButtons = () => {
    if (!scrollContainerRef.current) return;

    const el = scrollContainerRef.current;
    if (typeof window !== "undefined") {
      window.requestAnimationFrame(() => {
        const { scrollLeft, scrollWidth, clientWidth } = el;
        setShowLeftButton(scrollLeft > 0);
        setShowRightButton(scrollLeft < scrollWidth - clientWidth - 1);
      });
    } else {
      const { scrollLeft, scrollWidth, clientWidth } = el;
      setShowLeftButton(scrollLeft > 0);
      setShowRightButton(scrollLeft < scrollWidth - clientWidth - 1);
    }
  };

  useEffect(() => {
    checkScrollButtons();
  }, [activeCategory]);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener("scroll", checkScrollButtons, { passive: true });
    }
    window.addEventListener("resize", checkScrollButtons, { passive: true });
    return () => {
      if (container) {
        container.removeEventListener("scroll", checkScrollButtons);
      }
      window.removeEventListener("resize", checkScrollButtons);
    };
  }, []);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      const el = scrollContainerRef.current;
      const step = window.innerWidth < 768 ? el.clientWidth : 400;
      el.scrollBy({
        left: -step,
        behavior: "smooth",
      });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      const el = scrollContainerRef.current;
      const step = window.innerWidth < 768 ? el.clientWidth : 400;
      el.scrollBy({
        left: step,
        behavior: "smooth",
      });
    }
  };

  const handleCategoryChange = (categoryId: string) => {
    setActiveCategory(categoryId);
    // Reset scroll position when category changes
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollLeft = 0;
    }
  };

  const currentCourseSet = data.courseData[activeCategory] || [];

  return (
    <>
      <a
        href="#learn-apply-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-white text-black py-2 rounded z-50 focus:outline-none focus:ring-2 focus:ring-[#B30437]"
      >
        Skip to main content
      </a>

      <section
        id="learn-apply-content"
        tabIndex={-1}
        className="bg-white text-black pt-4 sm:pt-6 md:pt-8"
        aria-labelledby="main-heading"
      >
        <div className="max-w-[85rem] mx-auto pt-6 md:pt-14">
          {/* Header Section */}
          <div className="mb-4 sm:mb-6 md:mb-8">
            <h2
              id="main-heading"
              className="text-lg sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4 md:mb-6 leading-tight text-center px-2"
            >

              <HighlightText className="font-semibold hl-px-2.5">
                Learn. Apply. Repeat. Reflect.
              </HighlightText>
            </h2>
            {data.subtitle && (
              <p className="text-black text-sm sm:text-base md:text-lg text-center max-w-4xl mx-auto leading-relaxed px-4 md:px-0"
                dangerouslySetInnerHTML={{
                  __html: boldText(data.subtitle)
                }}
              />
            )}
          </div>

          {/* Subject Categories Navigation */}
          <nav
            className="w-full max-w-full"
            role="navigation"
            aria-labelledby="category-nav-heading"
          >
            <h3 id="category-nav-heading" className="sr-only">
              Course Subject Categories
            </h3>
            <div
              className="flex flex-nowrap overflow-x-auto scrollbar-hide gap-0 justify-start lg:justify-center w-full max-w-full"
              role="tablist"
              aria-label="Course categories"
            >
              {data.categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => handleCategoryChange(category.id)}
                  className={`relative shrink-0 min-w-[155px] md:shrink md:min-w-0 max-w-[200px] max-md:flex max-md:flex-col max-md:justify-start px-4 md:px-3 lg:px-6 py-3 sm:py-4 text-left focus:outline-none ${activeCategory === category.id
                    ? "text-black"
                    : "text-black hover:bg-[#F6F4F2]"
                    }`}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category.id}
                  aria-controls={`tabpanel-${category.id}`}
                  id={`tab-${category.id}`}
                  tabIndex={activeCategory === category.id ? 0 : -1}
                >
                  <div className="text-xs sm:text-sm font-bold" aria-hidden="true">
                    {category.label}
                  </div>
                  <div className="text-[10px] sm:text-xs">{category.title}</div>

                  {/* Bottom focus line */}
                  {activeCategory === category.id && (
                    <span className="absolute left-2 right-2 bottom-0 h-[2px] bg-[#202124]" />
                  )}
                </button>
              ))}
            </div>
          </nav>

          {/* Course Content Panel */}
          <div
            role="tabpanel"
            id={`tabpanel-${activeCategory}`}
            aria-labelledby={`tab-${activeCategory}`}
            className="relative"
          >
            <h3 className="sr-only">
              Course Modules for{" "}
              {data.categories.find((c) => c.id === activeCategory)?.title}
            </h3>

            {/* Cards Container with Border */}
            <div
              className="relative bg-white/50"
              role="region"
              aria-label="Course cards carousel"
            >
              {/* Navigation Buttons - Vertically Centered */}
              {showLeftButton && (
                <button
                  onClick={scrollLeft}
                  className="absolute left-1 sm:left-2 top-1/2 -translate-y-1/2 z-10 bg-[#B30437]/80 hover:bg-[#B30437] text-white p-2 sm:p-3 rounded-full transition-all duration-200 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-[#8B0329]"
                  type="button"
                  aria-label="Scroll to previous courses"
                  title="Previous courses"
                >
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 19l-7-7 7-7"
                    />
                  </svg>
                </button>
              )}

              {showRightButton && (
                <button
                  onClick={scrollRight}
                  className="absolute right-1 sm:right-2 top-1/2 -translate-y-1/2 z-10 bg-[#B30437]/80 hover:bg-[#B30437] text-white p-2 sm:p-3 rounded-full transition-all duration-200 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-[#8B0329]"
                  type="button"
                  aria-label="Scroll to next courses"
                  title="Next courses"
                >
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>
              )}

              {/* Scrollable Container */}
              <div
                ref={scrollContainerRef}
                className="flex overflow-x-auto scrollbar-hide snap-x snap-mandatory md:snap-none w-full max-w-full"
                style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
                role="list"
                aria-label={`${data.categories.find((c) => c.id === activeCategory)?.title} course locations`}
              >
                {currentCourseSet.map((courseSet, index) => (
                  <article
                    key={`${activeCategory}-${index}`}
                    className="bg-white text-black px-10 py-4 md:p-5 space-y-2 sm:space-y-3 flex-shrink-0 w-full min-w-full md:w-96 md:min-w-0 min-h-[280px] h-auto md:h-[350px] flex flex-col md:overflow-hidden snap-start md:snap-align-none max-md:border-l border-r border-b border-t border-gray-200"
                    role="listitem"
                    aria-labelledby={`course-set-${activeCategory}-${index}-heading`}
                  >
                    {/* Course Set Header */}
                    <div className="border-b border-gray-200 pb-2 sm:pb-3">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] sm:text-xs font-bold text-black tracking-wider">
                          {courseSet.term}
                        </span>
                      </div>
                      <h3
                        id={`course-set-${activeCategory}-${index}-heading`}
                        className="text-base sm:text-lg font-bold text-black"
                      >
                        {courseSet.location}
                      </h3>
                    </div>

                    {/* Course List */}
                    <div className="flex-1">
                      <h4 className="sr-only">Available Courses</h4>
                      <ul
                        className="space-y-2"
                        aria-label={`Courses available in ${courseSet.location}`}
                      >
                        {courseSet.courses
                          .slice(0, 4)
                          .map((course, courseIndex) => (
                            <li
                              key={`${activeCategory}-${index}-${courseIndex}`}
                              className="flex items-start space-x-2 sm:space-x-3 py-0.5 sm:py-1"
                            >
                              <div
                                className="w-1.5 h-1.5 bg-[#B30437] rounded-full mt-1.5 sm:mt-2 flex-shrink-0"
                                aria-hidden="true"
                              ></div>
                              <div className="flex-1 min-w-0">
                                <span
                                  className="text-[10px] sm:text-xs font-bold text-black mr-1 sm:mr-2"
                                  aria-label="Course code"
                                >
                                  {course.code}:
                                </span>
                                <span className="text-xs sm:text-sm text-black leading-relaxed">
                                  {course.title}
                                </span>
                              </div>
                            </li>
                          ))}
                      </ul>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default LearnApplyReflectRepeat;
