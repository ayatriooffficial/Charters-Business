"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import type { CurriculumCourse, CurriculumTerm } from "@/data/programmes";

interface CbaCurriculumTimelineProps {
  items: CurriculumTerm[];
  unitLabel?: string;
  ariaLabel?: string;
}

interface CourseGroup {
  category: string;
  courses: CurriculumCourse[];
}

function groupByCategory(courses: CurriculumCourse[]): CourseGroup[] {
  const groups: CourseGroup[] = [];
  for (const course of courses) {
    const cat = course.category?.trim() || "";
    const existing = groups.find((g) => g.category === cat);
    if (existing) {
      existing.courses.push(course);
    } else {
      groups.push({ category: cat, courses: [course] });
    }
  }
  return groups;
}

function getUniqueCategories(item: CurriculumTerm): string[] {
  const seen = new Set<string>();
  const all = [...(item.courses?.initial ?? []), ...(item.courses?.more ?? [])];
  for (const course of all) {
    const cat = course.category?.trim();
    if (cat) seen.add(cat);
  }
  return Array.from(seen);
}

const APPLIED_PREVIEW_LIMIT = 8;

const CbaCurriculumTimeline: React.FC<CbaCurriculumTimelineProps> = ({
  items,
  unitLabel = "Month",
  ariaLabel = "CBA 7-month curriculum timeline",
}) => {
  const unitLower = unitLabel.toLowerCase();
  const [selectedId, setSelectedId] = useState<string>(items[0]?.id ?? "");
  const [showAllApplied, setShowAllApplied] = useState(false);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const hasMountedRef = useRef(false);

  const selectedIndex = Math.max(
    0,
    items.findIndex((item) => item.id === selectedId)
  );
  const activeItem = items[selectedIndex];

  // Keep selected month card visible in the horizontal scroll strip on mobile/tablet
  // (skip on initial mount so the page doesn't jump-scroll on load).
  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    const el = tabRefs.current[selectedIndex];
    if (el) {
      el.scrollIntoView({
        behavior: "smooth",
        inline: "nearest",
        block: "nearest",
      });
    }
  }, [selectedIndex]);

  const maxTopicCount = useMemo(() => {
    return Math.max(
      1,
      ...items.map(
        (item) =>
          (item.courses?.initial?.length ?? 0) +
          (item.courses?.more?.length ?? 0)
      )
    );
  }, [items]);

  const maxCoreCount = useMemo(
    () => Math.max(1, ...items.map((item) => item.courses?.initial?.length ?? 0)),
    [items]
  );

  const maxAppliedCount = useMemo(
    () => Math.max(1, ...items.map((item) => item.courses?.more?.length ?? 0)),
    [items]
  );

  const selectMonth = (id: string) => {
    if (id !== selectedId) {
      setSelectedId(id);
      setShowAllApplied(false);
    }
  };

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % items.length;
    else if (event.key === "ArrowLeft")
      nextIndex = (index - 1 + items.length) % items.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = items.length - 1;

    if (nextIndex !== null) {
      event.preventDefault();
      const target = items[nextIndex];
      selectMonth(target.id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  if (!activeItem) return null;

  const initialCourses = activeItem.courses?.initial ?? [];
  const moreCourses = activeItem.courses?.more ?? [];
  const initialGroups = groupByCategory(initialCourses);
  const appliedToRender = showAllApplied
    ? moreCourses
    : moreCourses.slice(0, APPLIED_PREVIEW_LIMIT);
  const appliedGroups = groupByCategory(appliedToRender);
  const hasMoreApplied = moreCourses.length > APPLIED_PREVIEW_LIMIT;
  const focusCategories = getUniqueCategories(activeItem);
  const immersionHighlights =
    focusCategories.length === 0
      ? (activeItem.business ?? activeItem.collaboration ?? []).slice(0, 4)
      : [];
  const hasVerifiedExternalToolImage =
    typeof activeItem.culturalImage === "string" &&
    activeItem.culturalImage.startsWith("https://");

  return (
    <div className="px-3 sm:px-6 lg:px-8 pb-7 sm:pb-10 lg:pb-12">
      {/* Subtle swipe hint on mobile & tablet */}
      <p className="xl:hidden text-[10px] sm:text-[11px] font-medium text-[#5F6368]/75 leading-tight mb-1 sm:mb-2">
        Swipe to browse all {items.length} {unitLower}s &rarr;
      </p>

      {/* Top Row: Selectable Timeline Cards */}
      <div
        role="tablist"
        aria-label={ariaLabel}
        className="flex overflow-x-auto snap-x snap-mandatory gap-2 sm:gap-2.5 pb-1.5 sm:pb-2 scrollbar-none xl:grid xl:grid-cols-7 xl:overflow-visible xl:snap-none xl:pb-0"
      >
        {items.map((item, idx) => {
          const isSelected = item.id === activeItem.id;
          const coreCount = item.courses?.initial?.length ?? 0;
          const appliedCount = item.courses?.more?.length ?? 0;
          const totalCount = coreCount + appliedCount;
          const isInternshipMonth = Boolean(item.highlight?.trim());

          const coreWidthPct = Math.max(
            coreCount > 0 ? 18 : 0,
            Math.round((coreCount / maxCoreCount) * 100)
          );
          const appliedWidthPct =
            appliedCount > 0
              ? Math.max(14, Math.round((appliedCount / maxAppliedCount) * 100))
              : 0;
          const overallRatioPct = Math.max(
            20,
            Math.round((totalCount / maxTopicCount) * 100)
          );

          return (
            <button
              key={item.id}
              ref={(node) => {
                tabRefs.current[idx] = node;
              }}
              type="button"
              role="tab"
              id={`cba-month-tab-${item.id}`}
              aria-selected={isSelected}
              aria-controls={`cba-month-panel-${item.id}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => selectMonth(item.id)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`group text-left flex flex-col justify-between shrink-0 snap-start w-[176px] sm:w-[210px] xl:w-auto xl:shrink min-h-[144px] sm:min-h-[168px] p-3 sm:p-3.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B30437] focus-visible:ring-offset-1 ${
                isSelected
                  ? "bg-white border-2 border-[#111827]"
                  : "bg-white border border-gray-200 hover:border-[#B30437]/50 hover:bg-[#F6F4F2]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-1.5 mb-1.5 sm:mb-2">
                  <span
                    className={`text-[10.5px] font-bold uppercase tracking-[0.08em] whitespace-nowrap ${
                      isSelected ? "text-[#B30437]" : "text-[#5F6368]"
                    }`}
                  >
                    {item.term}
                  </span>
                  {isInternshipMonth && (
                    <span className="text-[9px] font-bold uppercase tracking-wider bg-[#B30437]/[0.08] text-[#B30437] px-1.5 py-0.5 leading-none">
                      Intern
                    </span>
                  )}
                </div>

                <h3 className="text-[13px] font-bold text-[#111827] leading-snug line-clamp-3 mb-1.5 sm:mb-2">
                  {item.title}
                </h3>

                {item.badges && item.badges.length > 0 && (
                  <p className="text-[10.5px] font-medium text-[#5F6368] leading-tight">
                    {item.badges[0].text}
                  </p>
                )}
              </div>

              {/* Compact proportional bar strip anchored to real module counts */}
              <div className="pt-2.5 sm:pt-4 mt-auto space-y-1 sm:space-y-1.5">
                <div className="w-full h-[5px] bg-gray-100 overflow-hidden">
                  <div
                    className="h-full bg-[#6E0222] transition-all duration-300"
                    style={{ width: `${coreWidthPct}%` }}
                  />
                </div>
                <div className="w-full h-[5px] bg-gray-100 overflow-hidden">
                  <div
                    className="h-full bg-[#B30437] transition-all duration-300"
                    style={{ width: `${appliedWidthPct}%` }}
                  />
                </div>
                <div className="w-full h-[5px] bg-gray-100 overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${
                      isInternshipMonth ? "bg-[#B30437]/50" : "bg-[#111827]"
                    }`}
                    style={{
                      width: `${isInternshipMonth ? 100 : overallRatioPct}%`,
                    }}
                  />
                </div>
                <p className="pt-0.5 text-[10px] font-medium text-[#5F6368] tabular-nums">
                  {totalCount} {totalCount === 1 ? "topic" : "topics"}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Compact Data Legend for Card Bars */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 sm:gap-x-5 sm:gap-y-1.5 mt-1.5 sm:mt-3 mb-2.5 sm:mb-4 text-[9.5px] sm:text-[10.5px] font-semibold uppercase tracking-[0.05em] sm:tracking-[0.07em] text-[#5F6368]">
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
          <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-[#6E0222] shrink-0 inline-block" aria-hidden="true" />
          Core Modules
        </span>
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
          <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-[#B30437] shrink-0 inline-block" aria-hidden="true" />
          Applied &amp; AI Topics
        </span>
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
          <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-[#111827] shrink-0 inline-block" aria-hidden="true" />
          Total Topic Volume
        </span>
        <span className="hidden sm:inline text-[#5F6368]/80 font-medium whitespace-nowrap">
          &middot; Bar length = relative module count
        </span>
      </div>

      {/* Detailed Curriculum Panel */}
      <div
        role="tabpanel"
        id={`cba-month-panel-${activeItem.id}`}
        aria-labelledby={`cba-month-tab-${activeItem.id}`}
        className="border border-[#111827] bg-white animate-fadeIn"
        key={activeItem.id}
      >
        {/* Panel Header */}
        <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1.5 md:gap-6 px-4 sm:px-6 lg:px-7 py-3 sm:py-4 lg:py-5 border-b border-gray-200">
          <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3.5 min-w-0">
            <div className="flex items-baseline justify-between gap-2 shrink-0">
              <span className="text-[19px] sm:text-2xl lg:text-[28px] font-extrabold tracking-tight text-[#111827] uppercase leading-none">
                {activeItem.term}
              </span>
              <span className="sm:hidden text-[10px] font-semibold uppercase tracking-[0.1em] text-[#5F6368] whitespace-nowrap">
                {unitLabel} {selectedIndex + 1} of {items.length}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 min-w-0">
              <h3 className="text-[15px] sm:text-base lg:text-lg font-bold text-[#111827] leading-snug">
                {activeItem.title}
              </h3>
              {activeItem.badges?.map((badge, bi) => (
                <span
                  key={bi}
                  className="inline-block bg-[#111827] text-white text-[10px] sm:text-[10.5px] font-semibold px-1.5 sm:px-2 py-0.5 leading-tight"
                >
                  {badge.text}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {activeItem.highlight?.trim() && (
              <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-[10.5px] font-bold uppercase tracking-[0.07em] sm:tracking-[0.08em] text-[#B30437] bg-[#B30437]/[0.06] border border-[#B30437]/20 px-2 py-0.5">
                {activeItem.highlight.trim()}
              </span>
            )}
            <span className="hidden sm:inline text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5F6368] whitespace-nowrap">
              {unitLabel} {selectedIndex + 1} of {items.length}
            </span>
          </div>
        </div>

        {/* Four-Column Detail Body (Desktop: 4 cols, Tablet: 2x2, Mobile: 1 col) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {/* Column A: In-class / Core Modules */}
          <div className="px-4 py-3.5 sm:p-5 lg:p-6 flex flex-col border-b lg:border-b-0 md:border-r border-gray-200 min-w-0">
            <div className="flex items-center gap-2 mb-2 sm:mb-3 lg:mb-4">
              <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-[#6E0222] shrink-0" aria-hidden="true" />
              <h4 className="text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.09em] sm:tracking-[0.1em] text-[#5F6368]">
                Core Modules
              </h4>
            </div>

            {initialCourses.length > 0 ? (
              <div className="space-y-2.5 sm:space-y-3.5 lg:space-y-4">
                {initialGroups.map((group, gi) => (
                  <div key={gi}>
                    {group.category && (
                      <p className="text-[11.5px] lg:text-[11px] font-bold text-[#111827] mb-1 sm:mb-1.5 lg:mb-2 leading-snug">
                        {group.category}
                      </p>
                    )}
                    <ul className="divide-y divide-gray-100">
                      {group.courses.map((course, ci) => (
                        <li
                          key={ci}
                          className="py-1.5 lg:py-2 first:pt-0 last:pb-0 text-[14px] lg:text-[13px] text-[#1F2937] leading-[1.35] lg:leading-snug break-words"
                        >
                          {course.code && (
                            <span className="font-semibold text-[#111827] mr-1">
                              {course.code}:
                            </span>
                          )}
                          {course.title}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-[14px] lg:text-[13px] text-[#5F6368]">
                No core modules listed for this {unitLower}.
              </p>
            )}
          </div>

          {/* Column B: Out-class / Applied & AI Topics */}
          <div className="px-4 py-3.5 sm:p-5 lg:p-6 flex flex-col border-b lg:border-b-0 lg:border-r border-gray-200 min-w-0">
            <div className="flex items-center gap-2 mb-2 sm:mb-3 lg:mb-4">
              <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-[#B30437] shrink-0" aria-hidden="true" />
              <h4 className="text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.09em] sm:tracking-[0.1em] text-[#5F6368]">
                Applied &amp; AI Topics
              </h4>
            </div>

            {moreCourses.length > 0 ? (
              <>
                <div className="space-y-2.5 sm:space-y-3.5 lg:space-y-4">
                  {appliedGroups.map((group, gi) => (
                    <div key={gi}>
                      {group.category && (
                        <p className="text-[11.5px] lg:text-[11px] font-bold text-[#111827] mb-1 sm:mb-1.5 lg:mb-2 leading-snug">
                          {group.category}
                        </p>
                      )}
                      <ul className="divide-y divide-gray-100">
                        {group.courses.map((course, ci) => (
                          <li
                            key={ci}
                            className="py-1.5 lg:py-2 first:pt-0 last:pb-0 text-[14px] lg:text-[13px] text-[#1F2937] leading-[1.35] lg:leading-snug break-words"
                          >
                            {course.code && (
                              <span className="font-semibold text-[#111827] mr-1">
                                {course.code}:
                              </span>
                            )}
                            {course.title}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {hasMoreApplied && (
                  <button
                    type="button"
                    onClick={() => setShowAllApplied((prev) => !prev)}
                    className="mt-2.5 sm:mt-4 self-start inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#B30437] hover:text-[#6E0222] border border-[#B30437]/25 hover:border-[#B30437] px-3 py-1.5 transition-colors cursor-pointer"
                  >
                    <span>{showAllApplied ? "−" : "+"}</span>
                    <span>
                      {showAllApplied
                        ? "Show fewer topics"
                        : `View all ${moreCourses.length} topics`}
                    </span>
                  </button>
                )}
              </>
            ) : (
              <p className="text-[14px] lg:text-[13px] text-[#5F6368] leading-[1.4]">
                All modules for {activeItem.term} are consolidated under Core
                Modules.
              </p>
            )}
          </div>

          {/* Column C: Preparation / Focus Tracks & Milestones */}
          <div className="px-4 py-3.5 sm:p-5 lg:p-6 flex flex-col border-b md:border-b-0 md:border-r border-gray-200 min-w-0">
            <div className="flex items-center gap-2 mb-2 sm:mb-3 lg:mb-4">
              <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-[#111827] shrink-0" aria-hidden="true" />
              <h4 className="text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.09em] sm:tracking-[0.1em] text-[#5F6368]">
                Focus Tracks &amp; Labs
              </h4>
            </div>

            {focusCategories.length > 0 && (
              <ul className="divide-y divide-gray-100 mb-2 sm:mb-3 lg:mb-4 last:mb-0">
                {focusCategories.map((cat) => (
                  <li
                    key={cat}
                    className="py-1.5 lg:py-2 first:pt-0 last:pb-0 text-[14px] lg:text-[13px] font-medium text-[#111827] leading-[1.35] lg:leading-snug break-words"
                  >
                    {cat}
                  </li>
                ))}
              </ul>
            )}

            {immersionHighlights.length > 0 && (
              <ul className="divide-y divide-gray-100 mb-2 sm:mb-3 lg:mb-4 last:mb-0">
                {immersionHighlights.map((entry, ei) => (
                  <li
                    key={ei}
                    className="py-1.5 lg:py-2 first:pt-0 last:pb-0 text-[14px] lg:text-[13px] text-[#1F2937] leading-[1.35] lg:leading-snug break-words"
                  >
                    {entry.subtitle ? (
                      <span className="font-medium text-[#111827]">
                        {entry.subtitle}
                      </span>
                    ) : (
                      entry.title
                    )}
                  </li>
                ))}
              </ul>
            )}

            {activeItem.highlight?.trim() && (
              <div className="mt-2 sm:mt-0 mb-2 sm:mb-3 p-2.5 sm:p-3 bg-[#B30437]/[0.05] border border-[#B30437]/20">
                <p className="text-[10px] font-bold uppercase tracking-[0.09em] text-[#B30437] mb-0.5 sm:mb-1">
                  Milestone
                </p>
                <p className="text-[13.5px] lg:text-[13px] font-semibold text-[#4F0118] leading-snug">
                  {activeItem.highlight.trim()}
                </p>
                {activeItem.businessNote && (
                  <p className="text-[12.5px] lg:text-[12px] text-[#5F6368] mt-0.5 sm:mt-1 leading-snug">
                    {activeItem.businessNote}
                  </p>
                )}
              </div>
            )}

            {hasVerifiedExternalToolImage && activeItem.culturalImage && (
              <div className="mt-2 border border-gray-200 overflow-hidden bg-[#F6F4F2]">
                <Image
                  src={activeItem.culturalImage}
                  alt={`${activeItem.title} tools and automation`}
                  width={480}
                  height={280}
                  className="w-full h-auto object-cover"
                />
              </div>
            )}

            {focusCategories.length === 0 &&
              immersionHighlights.length === 0 &&
              !activeItem.highlight?.trim() &&
              !hasVerifiedExternalToolImage && (
                <p className="text-[14px] lg:text-[13px] text-[#5F6368]">
                  See Core Modules and Applied Topics for this {unitLower}&apos;s
                  syllabus details.
                </p>
              )}
          </div>

          {/* Column D: Main Deliverable / Key Outcome (subtle burgundy tint) */}
          <div className="px-4 py-3.5 sm:p-5 lg:p-6 flex flex-col justify-between bg-[#B30437]/[0.04] min-w-0">
            <div>
              <h4 className="text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.09em] sm:tracking-[0.1em] text-[#B30437] mb-1.5 sm:mb-3 lg:mb-4">
                {activeItem.outcome ? "Key Outcome" : activeItem.project?.description ? "Term Project" : "Key Outcome"}
              </h4>
              <p className="text-[16px] sm:text-lg lg:text-[20px] font-extrabold text-[#111827] leading-snug lg:leading-tight mb-1.5 sm:mb-2.5 lg:mb-3">
                {activeItem.title}
              </p>
              {(activeItem.outcome || activeItem.project?.description) && (
                <p className="text-[14px] lg:text-[13.5px] text-[#4B5563] leading-[1.45] lg:leading-relaxed break-words">
                  {activeItem.outcome || activeItem.project?.description}
                </p>
              )}
            </div>

            <div className="mt-3 sm:mt-5 lg:mt-6 pt-2.5 sm:pt-3.5 border-t border-[#B30437]/15 flex flex-wrap items-center gap-x-2.5 sm:gap-x-3 gap-y-1 text-[11px] font-semibold text-[#5F6368] tabular-nums">
              <span>
                <strong className="text-[#111827]">{initialCourses.length}</strong>{" "}
                Core
              </span>
              <span aria-hidden="true">&middot;</span>
              <span>
                <strong className="text-[#111827]">{moreCourses.length}</strong>{" "}
                Applied
              </span>
              {activeItem.badges?.[0]?.text && (
                <>
                  <span aria-hidden="true">&middot;</span>
                  <span className="text-[#B30437]">
                    {activeItem.badges[0].text}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CbaCurriculumTimeline;
