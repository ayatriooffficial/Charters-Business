import React from "react";
import PlacementReportClient from "./PlacementReportClient";
import HighlightText from "../shared/HighlightObserver";

export const placementReportData = {
  title: "Charter's Career Transition '25'",
  description:
    "100% internship rate | Avg students earned +3 offers | +34% global internships/jobs",
  stats: {
    salaryJump: 3.05,
    highestSalary: 12.3,
    recruiters: 3120,
  },
  verification: {
    by: "B2j Analytics",
    verified: true,
  },
};

const PlacementReportDashboard = () => {
  return (
    <section
      className="mx-[0%] border-gray-300 bg-white text-black relative overflow-hidden"
      aria-labelledby="placement-report-heading"
    >
      {/* Report Header */}
      <div
        className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8 pt-22 sm:pt-22"
        role="region"
        aria-labelledby="placement-report-heading"
      >
        <div className="w-full mx-auto text-center px-4 sm:px-0">
          <div>
            <p
              className="text-xs sm:text-sm font-semibold text-[#B30437] tracking-wider mb-2 sm:mb-3"
              role="text"
            >
              PROVEN PLACEMENT REPORT
            </p>
            <h2
              id="placement-report-heading"
              className="leading-none text-black text-2xl sm:text-3xl md:text-[35px] font-semibold pb-[17px]"
            >
              Charters'{" "}
              <HighlightText className="mx-2 font-semibold text-black">
                &apos;Career Transition&apos;
              </HighlightText>
              {" "}'25/26'{" "}
            </h2>


          </div>

          <div className="flex flex-row overflow-x-auto scrollbar-none items-center gap-6 sm:flex-wrap sm:justify-center w-full px-4 sm:px-0 mb-5 sm:mb-0">
            {placementReportData.description
              .split("|")
              .map((item: string, index: number) => (
                <div key={index} className="flex items-center gap-2 flex-shrink-0">
                  <img
                    loading="lazy" decoding="async"
                    src="/dot-icon.svg"
                    width={16}
                    height={16}
                    alt="Bullet"
                    className="w-4 h-4 opacity-[0.5] flex-shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-sm sm:text-base text-[#5f6368] font-medium leading-snug whitespace-nowrap">
                    {item.trim()}
                  </span>
                </div>
              ))}
          </div>
        </div>
      </div>

      <div className="flex flex-row">
        <div className="flex-1 bg-gray-200 h-13 hidden md:block">
          <div className="flex-1 bg-white rounded-br-xl h-13 hidden md:block"></div>

        </div>

        <div className="hidden md:block md:w-[90%] max-w-[85rem] h-13 bg-gray-200 relative">
          <div className="absolute left-0 top-0 h-full w-[1px] bg-gradient-to-b from-gray-50 to-gray-200"></div>
          <div className="absolute right-0 top-0 h-full w-[1px] bg-gradient-to-b from-gray-50 to-gray-200"></div>
          <div className="flex-1 bg-white rounded-bl-xl rounded-br-xl h-13 hidden md:block"></div>
        </div>

        <div className="flex-1 bg-gray-200 h-13 hidden md:block">
          <div className="flex-1 bg-white rounded-bl-xl h-13 hidden md:block"></div>
        </div>
      </div>

      <div className="flex flex-row w-full">
        <div className="flex-1 bg-gray-200 hidden md:block">
          <div className="relative bg-white w-full h-full rounded-tr-xl">
            <div className="absolute top-0 -right-[4px] w-[calc(100%+4px)] h-[1px] bg-gradient-to-r from-gray-50 to-gray-200 rounded-tr-xl"></div>
          </div>
        </div>

        {/* Main client component */}
        <div className="md:w-[90%] max-w-[85rem] w-full">
          <PlacementReportClient
            stats={placementReportData.stats}
            verification={placementReportData.verification}
          />
        </div>
        <div className="flex-1 bg-gray-200 hidden md:block">
          <div className="relative bg-white w-full h-full rounded-tl-xl">
            <div className="absolute top-0 -left-[4px] w-[calc(100%+4px)] h-[1px] bg-gradient-to-l from-gray-50 to-gray-200 rounded-tr-xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlacementReportDashboard;