"use client";

import React from "react";
import Image from "next/image";
import { getCloudinaryUrl } from "@/lib/cloudinary";
import HighlightText from "../shared/HighlightObserver";
import {
  ProgrammeAssetConfig,
  ScheduleDay,
  ScheduleItem,
} from "@/data/programmes";

interface WeekAtTetrProps {
  data?: {
    imageSrc?: string;
    title?: string;
    subtitle?: string;
    schedule?: ScheduleDay[];
  };
  assets?: Pick<ProgrammeAssetConfig, "timetableImage">;
}

// Box colours: background + bottom line
const CARD_COLOURS: Record<string, string> = {
  yellow: "bg-[#FFF6DC] border-b-[#F2C94C]",
  mint: "bg-[#E2F4EC] border-b-[#4FB28A]",
  pink: "bg-[#FBE5EB] border-b-[#E8809D]",
  blue: "bg-[#E4EFFC] border-b-[#6FA3E0]",
  white: "bg-[#F0EDEC] border-b-[#A69D9A]",
};

const TITLE_COLOURS: [string, string][] = [
  ["Gen AI", "yellow"],
  ["personal branding", "mint"],
  ["Sven Hering", "pink"],
  ["Corporate English", "mint"],
  ["product mindset", "yellow"],
  ["Core Foundation", "blue"],
  ["Meditation", "mint"],
  ["Weekly Reflection Seminar", "white"],
  ["ChatGPT", "yellow"],
  ["Consumer Behavior", "mint"],
  ["better leader", "yellow"],
  ["Crawl", "blue"],
  ["Expert Sessions", "pink"],
  ["Digital Networking", "blue"],
];

const getColour = (
  item: ScheduleItem,
  day: string
): string => {
  const match = TITLE_COLOURS.find(([text]) =>
    item.title?.toLowerCase().includes(text.toLowerCase())
  );

  const tone =
    match?.[1] ??
    (item as { tone?: string }).tone ??
    (day === "Saturday" || day === "Sunday" ? "pink" : "yellow");

  return CARD_COLOURS[tone] ?? CARD_COLOURS.white;
};

const ScheduleCard = ({
  item,
  day,
  index,
  isLast,
  active,
  onSelect,
}: {
  item: ScheduleItem;
  day: string;
  index: number;
  isLast: boolean;
  active: boolean;
  onSelect: () => void;
}) => {
  const hasText = Boolean(
    item.tag ||
    item.title ||
    item.description ||
    (item.points && item.points.length > 0)
  );

  const photoOnly = Boolean(item.image) && !hasText;

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelect();
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={active}
      data-schedule-card={`${day}-${index}`}
      onClick={onSelect}
      onKeyDown={onKey}
      className={`relative flex flex-col min-w-0 gap-2.5 p-1.5 border border-b-[3px] border-t-[#E5E5E5] border-x-[#E5E5E5] text-[#111111] cursor-pointer hyphens-none transition-[transform,box-shadow,border-color,background-color] duration-[220ms] ease-[ease] motion-reduce:transition-none [&:hover]:border-[rgba(179,4,55,0.7)]! [&:hover]:bg-[#FFF4F6]! [&:hover]:[transform:translateY(-4px)] [&:hover]:shadow-[0_2px_10px_rgba(179,4,55,0.22)] [&:hover]:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B30437] ${getColour(item, day)}${isLast ? " flex-auto" : ""}${active ? " border-t-[#B30437] border-x-[#B30437]" : ""}${day === "Sunday" ? " md:max-lg:h-[440px]" : ""}`}
    >
      {item.image &&
        (photoOnly ? (
          <div
            data-schedule-photo=""
            className={`relative w-full flex-auto overflow-hidden ${day === "Saturday"
              ? "min-h-[200px] max-lg:aspect-[3/4] max-lg:min-h-[360px]"
              : "min-h-[200px] max-lg:aspect-[4/4.3] max-lg:min-h-[220px]"
              }`}
          >
            <Image
              src={getCloudinaryUrl(item.image, {
                width: 500,
                quality: "auto",
                format: "auto",
              })}
              alt={item.title ?? `${day} at Charters' Union`}
              fill
              sizes="(max-width: 1023px) 100vw, 220px"
              className="object-cover object-[50%_0%]"
            />
          </div>
        ) : (
          <div
            data-schedule-photo=""
            className={`relative overflow-hidden ${day === "Saturday"
              ? "flex-[1_1_0] min-h-[260px] w-[calc(100%+20px)] -mx-2.5"
              : day === "Sunday"
                ? "flex-[1_1_0] min-h-[260px] w-full"
                : "shrink-0 w-full"
              }`}
          >
            <Image
              src={getCloudinaryUrl(item.image, {
                width: 500,
                quality: "auto",
                format: "auto",
              })}
              alt={item.title ?? `${day} at Charters' Union`}
              width={400}
              height={400}
              sizes="(max-width: 1023px) 100vw, 220px"
              className={
                day === "Saturday" || day === "Sunday"
                  ? "absolute inset-0 block w-full h-full object-cover object-[50%_20%]"
                  : "block w-full h-auto"
              }
            />
          </div>
        ))}

      {hasText && (
        <div className={`min-w-0${day === "Sunday" ? " flex-[1_1_0]" : ""}`}>
          {item.tag && <p className="mb-1 text-[10px] font-semibold leading-[1.3] tracking-[0.06em] uppercase text-[#B30437]">{item.tag}</p>}
          {item.title && (
            <p className="text-[13px] font-bold leading-[1.3] text-[#111111]">{item.title}</p>
          )}
          {item.description && (
            <p className="mt-1.5 text-[11.5px] leading-[1.4] text-[#4A4A4A]">{item.description}</p>
          )}

          {item.points && item.points.length > 0 && (
            <ul className="mt-1.5 flex list-none flex-col gap-[5px] text-[11.5px] leading-[1.4] text-[#4A4A4A]">
              {item.points.map((point) => (
                <li key={point} className="flex items-start gap-1.5 min-w-0">
                  <span aria-hidden="true" className="w-1 h-1 mt-1.5 shrink-0 bg-[#B30437]" />
                  <span className="min-w-0">{point}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};

const WeekAtTetr = ({ data, assets }: WeekAtTetrProps) => {
  const timetableImage = data?.imageSrc || assets?.timetableImage;
  const heading = data?.title;
  const subtitle = data?.subtitle;
  const schedule = data?.schedule;

  const [activeKey, setActiveKey] = React.useState<string | null>(null);

  const getItems = (d: ScheduleDay): ScheduleItem[] => {
    if (!d.optional || d.items.some((item) => item.title)) return d.items;

    const image = d.items.find((item) => item.image)?.image;

    if (d.day === "Saturday") {
      return [
        {
          image,
          title: "Industry Expert Sessions",
        },
      ];
    }

    if (d.day === "Sunday") {
      return [
        {
          image,
          title: "Digital Networking & Self-Learning",
          points: [
            "Professional LinkedIn Networking",
            "Professional Portfolio Development",
            "Case Study Practice",
            "AI Challenges",
            "Weekly Reflection & Revision",
          ],
        },
      ];
    }

    return d.items;
  };

  // Highlight only "Charters' Union" within the heading
  const highlightWord = "Charters' Union";
  const headingParts = heading?.split(highlightWord) ?? [];

  return (
    <>
      <div className="w-full overflow-x-clip bg-white pt-[55px] max-lg:py-9 font-sans" aria-labelledby="week-heading">
        <div className="section-header-block mx-auto w-full max-w-[1360px]">
          <div className="pb-[3.25rem] text-center" id="week-content">
            <p id="timetable-heading" className="mb-3 text-[13px] font-semibold leading-[1.3] tracking-[0.08em] uppercase text-[#B30437]">
              WEEKLY SCHEDULE OVERVIEW
            </p>

            <h2 id="week-heading" className="mb-3 text-center text-[clamp(22px,2.5vw,34px)] font-bold leading-[1.2] text-[#111111]">
              {headingParts.length === 2 ? (
                <>
                  {headingParts[0]}
                  <HighlightText className="font-bold hl-px-0">
                    {highlightWord}
                  </HighlightText>
                  {headingParts[1]}
                </>
              ) : (
                heading
              )}
            </h2>

            <p className="text-base px-[20px] md:px-[50px] lg:px-[70px] sm:text-lg text-[#5f6368]">{subtitle}</p>
          </div>

          <section
            data-schedule-section=""
            className="w-full min-w-0 overflow-x-clip"
            role="region"
            aria-labelledby="timetable-heading"
          >
            {schedule && schedule.length > 0 ? (
              <div
                data-schedule-grid=""
                className="grid w-full min-w-0 items-stretch gap-[7px] grid-cols-7 max-lg:grid-cols-none max-lg:grid-flow-col max-lg:auto-cols-[calc((100%-8px)/2)] md:max-lg:auto-cols-[200px] max-lg:gap-2 max-lg:overflow-x-auto max-lg:overscroll-x-contain max-lg:snap-x max-lg:snap-mandatory max-lg:pt-[5px] max-lg:[scrollbar-width:none] max-lg:[&::-webkit-scrollbar]:hidden"
                onKeyDown={(e) =>
                  e.key === "Escape" && setActiveKey(null)
                }
              >
                {schedule.map((d) => {
                  const items = getItems(d);

                  return (
                    <div
                      key={d.day}
                      data-schedule-col={d.day}
                      className="flex h-full min-w-0 flex-col max-lg:snap-start"
                    >
                      <div
                        data-schedule-header={d.day}
                        className={`flex h-[46px] shrink-0 flex-col items-center justify-center border px-1.5 text-center hyphens-none ${d.optional ? "bg-[#F5F0F1] border-[#E3D6D9]" : "bg-[#B30437] border-[#B30437]"}`}
                      >
                        <h3 className={`text-[12px] font-semibold leading-none tracking-[0.06em] uppercase whitespace-nowrap ${d.optional ? "text-[#9E6B75]" : "text-white"}`}>{d.day}</h3>
                        {d.optional && (
                          <span className="mt-1 block text-[10px] font-medium leading-none tracking-[0.04em] whitespace-nowrap text-[#9E6B75]">
                            Optional
                          </span>
                        )}
                      </div>

                      <div className="flex min-w-0 flex-auto flex-col gap-1.5 min-h-[440px] max-lg:min-h-0">
                        {items.map((item, i) => (
                          <ScheduleCard
                            key={`${d.day}-${i}`}
                            item={item}
                            day={d.day}
                            index={i}
                            isLast={i === items.length - 1}
                            active={activeKey === `${d.day}-${i}`}
                            onSelect={() =>
                              setActiveKey(
                                activeKey === `${d.day}-${i}`
                                  ? null
                                  : `${d.day}-${i}`
                              )
                            }
                          />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <figure className="relative m-0 w-full">
                {timetableImage && (
                  <Image
                    src={getCloudinaryUrl(timetableImage, {
                      width: 1200,
                      quality: "auto",
                      format: "auto",
                    })}
                    alt="Weekly timetable showing daily activities at Charters' Union"
                    width={1200}
                    height={800}
                    className="block w-full h-auto"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1200px"
                  />
                )}
              </figure>
            )}
          </section>
        </div>
      </div>
    </>
  );
};

export default WeekAtTetr;
