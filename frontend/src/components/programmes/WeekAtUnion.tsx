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

// Box colours: [background, bottom line]
const CARD_COLOURS: Record<string, [string, string]> = {
  yellow: ["#FFF6DC", "#F2C94C"],
  mint: ["#E2F4EC", "#4FB28A"],
  pink: ["#FBE5EB", "#E8809D"],
  blue: ["#E4EFFC", "#6FA3E0"],
  white: ["#FFFFFF", "#EADDE0"],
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
): [string, string] => {
  const match = TITLE_COLOURS.find(([text]) =>
    item.title?.toLowerCase().includes(text.toLowerCase())
  );

  const tone =
    match?.[1] ??
    (item as { tone?: string }).tone ??
    (day === "Saturday" || day === "Sunday" ? "pink" : "yellow");

  return CARD_COLOURS[tone] ?? CARD_COLOURS.white;
};

const ScheduleStyles = () => (
  <style>{`
    .cu-week-skip {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border: 0;
    }

    .cu-week-skip:focus {
      position: fixed;
      top: 16px;
      left: 16px;
      width: auto;
      height: auto;
      margin: 0;
      padding: 8px 16px;
      overflow: visible;
      clip: auto;
      background: #ffffff;
      color: #111111;
      border: 1px solid #B30437;
      z-index: 50;
    }

    .cu-week-root,
    .cu-week-root *,
    .cu-week-root *::before,
    .cu-week-root *::after {
      box-sizing: border-box;
    }

    .cu-week-root {
      width: 100%;
      background-color: #ffffff;
      padding: 48px 0;
      overflow-x: clip;
      font-family: var(--font-inter), Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
    }

    .cu-week-inner {
      width: 100%;
      max-width: 1360px;
      margin: 0 auto;
      padding: 0 10px;
    }

    .cu-week-heading-block {
      text-align: center;
      margin: 0 0 28px;
    }

    .cu-week-eyebrow {
      margin: 0 0 12px;
      font-size: 13px;
      font-weight: 600;
      line-height: 1.3;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #B30437;
    }

    .cu-week-title {
      margin: 0 0 12px;
      font-size: clamp(22px, 2.5vw, 34px);
      font-weight: 700;
      line-height: 1.2;
      color: #111111;
      text-align: center;
    }

    .cu-week-subtitle {
      margin: 0 auto;
      max-width: 720px;
      font-size: 15px;
      line-height: 1.5;
      color: #4A4A4A;
    }

    .cu-week-section {
      width: 100%;
      min-width: 0;
      overflow-x: clip;
      padding: 8px 0 14px;
    }

    .cu-week-grid {
      display: grid;
      width: 100%;
      min-width: 0;
      grid-template-columns: repeat(7, minmax(0, 1fr));
      align-items: stretch;
      gap: 10px;
    }

    .cu-week-col {
      display: flex;
      flex-direction: column;
      min-width: 0;
      height: 100%;
      gap: 10px;
    }

    .cu-week-header {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      height: 46px;
      padding: 0 10px;
      border-radius: 0;
      border: 1px solid #B30437;
      background-color: #B30437;
      color: #ffffff;
      text-align: center;
      overflow-wrap: normal;
      word-break: normal;
      hyphens: none;
    }

    .cu-week-header--optional {
      background-color: #ffffff;
      border-color: rgba(179, 4, 55, 0.45);
      color: #B30437;
    }

    .cu-week-header-day {
      margin: 0;
      font-size: 12px;
      font-weight: 600;
      line-height: 1;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      white-space: nowrap;
    }

    .cu-week-header-opt {
      margin: 4px 0 0;
      font-size: 10px;
      font-weight: 500;
      line-height: 1;
      letter-spacing: 0.04em;
      color: rgba(179, 4, 55, 0.8);
      white-space: nowrap;
    }

    .cu-week-items {
      display: flex;
      flex-direction: column;
      flex: 1 1 auto;
      min-width: 0;
      min-height: 440px;
      gap: 6px;
    }

    .cu-week-card {
      position: relative;
      display: flex;
      flex-direction: column;
      min-width: 0;
      padding: 10px;
      gap: 10px;
      background-color: #ffffff;
      border: 1px solid #E5E5E5;
      border-radius: 0;
      color: #111111;
      cursor: pointer;
      transition: transform 220ms ease, box-shadow 220ms ease, border-color 220ms ease, background-color 220ms ease;
      overflow-wrap: normal;
      word-break: normal;
      hyphens: none;
    }

    .cu-week-card--last {
      flex: 1 1 auto;
    }

    .cu-week-root .cu-week-card:hover {
      border-color: rgba(179, 4, 55, 0.7) !important;
      background-color: #FFF4F6 !important;
      transform: translateY(-4px) !important;
      box-shadow: 0 8px 20px rgba(179, 4, 55, 0.22) !important;
      z-index: 10;
    }

    .cu-week-card:focus-visible {
      outline: 2px solid #B30437;
      outline-offset: 2px;
    }

    .cu-week-card--active {
      border-color: #B30437;
      background-color: #FDF7F8;
    }

    .cu-week-photo {
      position: relative;
      width: 100%;
      flex-shrink: 0;
      overflow: hidden;
      border-radius: 0;
    }

    .cu-week-photo img {
      display: block;
      width: 100%;
      height: auto;
      border-radius: 0;
    }

    .cu-week-photo--fill {
      flex: 1 1 auto;
      min-height: 200px;
    }

    .cu-week-photo--fill img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: 50% 0%;
    }

    .cu-week-text {
      min-width: 0;
      padding: 0;
      margin: 0;
    }

    .cu-week-tag {
      margin: 0 0 4px;
      font-size: 10px;
      font-weight: 600;
      line-height: 1.3;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: #B30437;
    }

    .cu-week-card-title {
      margin: 0;
      font-size: 13px;
      font-weight: 700;
      line-height: 1.3;
      color: #111111;
    }

    .cu-week-desc {
      margin: 6px 0 0;
      font-size: 11.5px;
      line-height: 1.4;
      color: #4A4A4A;
    }

    .cu-week-list {
      margin: 6px 0 0;
      padding: 0;
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 5px;
      font-size: 11.5px;
      line-height: 1.4;
      color: #4A4A4A;
    }

    .cu-week-list-item {
      display: flex;
      align-items: flex-start;
      gap: 6px;
      min-width: 0;
    }

    .cu-week-dot {
      width: 4px;
      height: 4px;
      margin-top: 6px;
      flex-shrink: 0;
      background-color: #B30437;
      border-radius: 0;
    }

    .cu-week-fallback-img {
      display: block;
      width: 100%;
      height: auto;
    }

    @media (max-width: 1023px) {
      .cu-week-root {
        padding: 36px 0;
      }

      .cu-week-grid {
        grid-template-columns: 1fr;
      }

      .cu-week-items {
        min-height: 0;
      }

      .cu-week-photo--sat {
        aspect-ratio: 3 / 4;
        min-height: 360px;
      }

      .cu-week-photo--fill-other {
        aspect-ratio: 4 / 4.3;
        min-height: 220px;
      }

      .cu-week-root [data-schedule-col="Sunday"] .cu-week-card {
        height: 440px;
      }

      .cu-week-root [data-schedule-col="Sunday"] .cu-week-card .cu-week-photo:not(.cu-week-photo--fill) {
        min-height: 0;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .cu-week-card {
        transition: none;
      }
    }

    /* Saturday and Sunday styling */
    .cu-week-root [data-schedule-header="Saturday"],
    .cu-week-root [data-schedule-header="Sunday"] {
      display: flex !important;
      flex-direction: column !important;
      background-color: #F5F0F1 !important;
      border-color: #E3D6D9 !important;
    }

    .cu-week-root [data-schedule-header="Saturday"] *,
    .cu-week-root [data-schedule-header="Sunday"] * {
      color: #9E6B75 !important;
    }

    .cu-week-root [data-schedule-header="Saturday"]::before,
    .cu-week-root [data-schedule-header="Sunday"]::before,
    .cu-week-root [data-schedule-header="Saturday"] h3::before,
    .cu-week-root [data-schedule-header="Sunday"] h3::before {
      background-color: #9E6B75 !important;
    }

    .cu-week-root [data-schedule-header] .cu-week-header-opt {
      display: block !important;
    }

    @media (min-width: 1024px) {
      .cu-week-root .cu-week-grid {
        grid-template-columns: repeat(7, minmax(0, 1fr)) !important;
      }

      .cu-week-root [data-schedule-col] {
        width: auto !important;
        max-width: none !important;
        min-width: 0 !important;
      }
    }

    .cu-week-root [data-schedule-col="Saturday"] .cu-week-photo:not(.cu-week-photo--fill) {
      aspect-ratio: 3 / 4;
      height: auto !important;
    }

    .cu-week-root [data-schedule-col="Sunday"] .cu-week-photo:not(.cu-week-photo--fill) {
      aspect-ratio: 16 / 10;
      height: auto !important;
    }

    .cu-week-root [data-schedule-col="Saturday"] .cu-week-photo:not(.cu-week-photo--fill) img,
    .cu-week-root [data-schedule-col="Sunday"] .cu-week-photo:not(.cu-week-photo--fill) img {
      width: 100% !important;
      height: 100% !important;
      object-fit: cover !important;
      object-position: 50% 20% !important;
    }

    /* Saturday: tall photo, title below. Sunday: half photo, half text. */
    .cu-week-root [data-schedule-col="Saturday"] .cu-week-card .cu-week-photo:not(.cu-week-photo--fill) {
      width: calc(100% + 20px);
      margin-right: -10px;
      margin-left: -10px;
    }

    .cu-week-root [data-schedule-col="Saturday"] .cu-week-card .cu-week-photo:not(.cu-week-photo--fill),
    .cu-week-root [data-schedule-col="Sunday"] .cu-week-card .cu-week-photo:not(.cu-week-photo--fill) {
      flex: 1 1 0 !important;
      aspect-ratio: auto !important;
      min-height: 260px;
    }

    .cu-week-root [data-schedule-col="Saturday"] .cu-week-photo:not(.cu-week-photo--fill) img,
    .cu-week-root [data-schedule-col="Sunday"] .cu-week-photo:not(.cu-week-photo--fill) img {
      position: absolute !important;
      inset: 0;
    }

    .cu-week-root [data-schedule-col="Sunday"] .cu-week-card .cu-week-text {
      flex: 1 1 0;
    }

    /* Phones only: two days at a time, swipe sideways, no scroll bar */
    @media (max-width: 767px) {
      .cu-week-root .cu-week-grid {
        grid-template-columns: none;
        grid-auto-flow: column;
        grid-auto-columns: calc((100% - 8px) / 2);
        gap: 8px;
        overflow-x: auto;
        overscroll-behavior-x: contain;
        scroll-snap-type: x mandatory;
        scrollbar-width: none;
        padding-top: 5px;
      }

      .cu-week-root .cu-week-grid::-webkit-scrollbar {
        display: none;
      }

      .cu-week-root .cu-week-col {
        scroll-snap-align: start;
      }

      .cu-week-root [data-schedule-col="Sunday"] .cu-week-card {
        height: auto;
      }
    }
  `}</style>
);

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
      style={{
        backgroundColor: getColour(item, day)[0],
        borderBottom: `3px solid ${getColour(item, day)[1]}`,
      }}
      onClick={onSelect}
      onKeyDown={onKey}
      className={`cu-week-card${isLast ? " cu-week-card--last" : ""}${active ? " cu-week-card--active" : ""}`}
    >
      {item.image &&
        (photoOnly ? (
          <div
            data-schedule-photo=""
            className={`cu-week-photo cu-week-photo--fill ${
              day === "Saturday"
                ? "cu-week-photo--sat"
                : "cu-week-photo--fill-other"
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
              style={{
                objectFit: "cover",
                objectPosition: "50% 0%",
              }}
            />
          </div>
        ) : (
          <div data-schedule-photo="" className="cu-week-photo">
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
              style={{
                display: "block",
                width: "100%",
                height: "auto",
              }}
            />
          </div>
        ))}

      {hasText && (
        <div className="cu-week-text">
          {item.tag && <p className="cu-week-tag">{item.tag}</p>}
          {item.title && (
            <p className="cu-week-card-title">{item.title}</p>
          )}
          {item.description && (
            <p className="cu-week-desc">{item.description}</p>
          )}

          {item.points && item.points.length > 0 && (
            <ul className="cu-week-list">
              {item.points.map((point) => (
                <li key={point} className="cu-week-list-item">
                  <span aria-hidden="true" className="cu-week-dot" />
                  <span style={{ minWidth: 0 }}>{point}</span>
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
      <ScheduleStyles />

      <a href="#week-content" className="cu-week-skip">
        Skip to weekly schedule content
      </a>

      <div className="cu-week-root" aria-labelledby="week-heading">
        <div className="cu-week-inner section-header-block">
          <div className="cu-week-heading-block" id="week-content">
            <p id="timetable-heading" className="cu-week-eyebrow">
              WEEKLY SCHEDULE OVERVIEW
            </p>

            <h2 id="week-heading" className="cu-week-title">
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

            <p className="cu-week-subtitle">{subtitle}</p>
          </div>

          <section
            data-schedule-section=""
            className="cu-week-section"
            role="region"
            aria-labelledby="timetable-heading"
          >
            {schedule && schedule.length > 0 ? (
              <div
                data-schedule-grid=""
                className="cu-week-grid"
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
                      className="cu-week-col"
                    >
                      <div
                        data-schedule-header={d.day}
                        className={`cu-week-header${d.optional ? " cu-week-header--optional" : ""}`}
                      >
                        <h3 className="cu-week-header-day">{d.day}</h3>
                        {d.optional && (
                          <span className="cu-week-header-opt">
                            Optional
                          </span>
                        )}
                      </div>

                      <div className="cu-week-items">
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
              <figure
                style={{
                  position: "relative",
                  width: "100%",
                  margin: 0,
                }}
              >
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
                    className="cu-week-fallback-img"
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
