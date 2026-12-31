'use client';

import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { PlacementReportConfig } from './placementChartConfigs';

interface DistributionItem {
  label: string;
  value: number;
  percentage: string;
}

interface CbaPlacementChartProps {
  experienceData: DistributionItem[];
  backgroundData: DistributionItem[];
  inView: boolean;
  config?: PlacementReportConfig;
}

interface ZoneDatum {
  index: number;
  key: string;
  country: string;
  reportedCountryShare: string | null;
  industry: string;
  partTime: number;
  internship: number;
  fullTime: number;
  focus?: string;
  originalExperience?: DistributionItem;
  originalBackground?: DistributionItem;
}

function formatDatasetLabel(raw: string): string {
  return raw
    .replace(/_/g, ' ')
    .replace(/(\d)(YR|YRS)\b/i, '$1 $2')
    .trim();
}

interface SeriesConfig {
  id: 'fullTime' | 'internship' | 'partTime';
  label: string;
  color: string;
  textColor: string;
  strokeWidth: number;
  dashArray?: string;
  showMarkers: boolean;
}

interface SeriesPoint {
  x: number;
  y: number;
  value: number;
  zone: ZoneDatum;
}

type SeriesDataMap = Record<
  SeriesConfig['id'],
  {
    points: SeriesPoint[];
    path: string;
  }
>;

// Charters' Union burgundy/maroon palette with gold dashed Part-Time line and neutral greys
const BRAND = {
  deepBurgundy: '#6E0222',
  primary: '#B30437',
  gold: '#B08916',
  goldText: '#8A6B11',
  hoverTint: 'rgba(179, 4, 55, 0.035)',
  headingText: '#111827',
  axisText: '#5F6368',
  gridLine: '#EFEFEF',
  axisLine: '#E2E4E7',
  dividerLine: '#D6D9DD',
};

// Display & legend order: 1. Part-Time Internship, 2. Full-Time Internship, 3. Internship
const SERIES: SeriesConfig[] = [
  {
    id: 'partTime',
    label: 'Part-Time Internship',
    color: BRAND.gold,
    textColor: BRAND.goldText,
    strokeWidth: 2.25,
    dashArray: '6 4',
    showMarkers: false,
  },
  {
    id: 'fullTime',
    label: 'Full-Time Internship',
    color: BRAND.deepBurgundy,
    textColor: BRAND.deepBurgundy,
    strokeWidth: 2.5,
    showMarkers: true,
  },
  {
    id: 'internship',
    label: 'Internship',
    color: BRAND.primary,
    textColor: BRAND.primary,
    strokeWidth: 2.5,
    showMarkers: true,
  },
];

// Rendering order matches SERIES: 1. Part-Time Internship, 2. Full-Time Internship, 3. Internship
const PAINT_ORDER_SERIES: SeriesConfig[] = [SERIES[0], SERIES[1], SERIES[2]];

// Existing percentage values preserved unchanged
const COUNTRY_CONFIG: Array<{
  matchKeys: string[];
  display: string;
  partTime: number;
  internship: number;
  fullTime: number;
}> = [
  { matchKeys: ['QATAR'], display: 'Qatar', partTime: 12, internship: 26, fullTime: 40 },
  { matchKeys: ['INDIA'], display: 'India', partTime: 18, internship: 34, fullTime: 49 },
  { matchKeys: ['DUBAI', 'UAE'], display: 'Dubai', partTime: 16, internship: 31, fullTime: 46 },
  { matchKeys: ['SAUDI', 'SAUDI ARABIA'], display: 'Saudi Arabia', partTime: 22, internship: 39, fullTime: 56 },
  { matchKeys: ['SINGAPOR', 'SINGAPORE'], display: 'Singapore', partTime: 26, internship: 44, fullTime: 63 },
  { matchKeys: ['CANADA'], display: 'Canada', partTime: 29, internship: 48, fullTime: 67 },
];

const INDUSTRY_CONFIG: Array<{ matchKeys: string[]; display: string }> = [
  { matchKeys: ['CONSULTANCY'], display: 'Consultancy' },
  { matchKeys: ['ACCOUNTANTCY', 'ACCOUNTANCY'], display: 'Accountancy' },
  { matchKeys: ['MARKETING'], display: 'Marketing' },
  { matchKeys: ['ENTREPRENEURS', 'ENTREPRENEURSHIP'], display: 'Entrepreneurship' },
  { matchKeys: ['FINANCE'], display: 'Finance' },
  { matchKeys: ['PRODUCT'], display: 'Product' },
];

// Wide, spacious horizontal proportions without side/bottom axis titles
const SVG_WIDTH = 1080;
const SVG_HEIGHT = 290;
const PAD_LEFT = 46;
const PAD_RIGHT = 132;
const PAD_TOP = 12;
const PAD_BOTTOM = 34;

const PLOT_LEFT = PAD_LEFT;
const PLOT_RIGHT = SVG_WIDTH - PAD_RIGHT;
const PLOT_TOP = PAD_TOP;
const PLOT_BOTTOM = SVG_HEIGHT - PAD_BOTTOM;
const PLOT_WIDTH = PLOT_RIGHT - PLOT_LEFT;
const PLOT_HEIGHT = PLOT_BOTTOM - PLOT_TOP;

// Standard 0%–100% percentage scale keeps the three series visually cohesive
// without altering any underlying values or baseline.
const Y_MAX = 100;
const Y_TICKS = [0, 20, 40, 60, 80, 100];

const COL_WIDTH = PLOT_WIDTH / COUNTRY_CONFIG.length;
const xForZoneLeft = (idx: number) => PLOT_LEFT + idx * COL_WIDTH;
const xForCenter = (idx: number) => PLOT_LEFT + COL_WIDTH * (idx + 0.5);
const yForPct = (pct: number) => PLOT_BOTTOM - (pct / Y_MAX) * PLOT_HEIGHT;

// Hoisted stylesheet: run stroke-dashoffset and fill-box marker animations
// on desktop only (1024px+) and respect reduced motion. On mobile and tablet,
// the chart renders instantly with zero SVG repaint overhead during scroll.
const CHART_KEYFRAMES = `
  .cba-scroll-area {
    touch-action: pan-x pan-y;
    -webkit-overflow-scrolling: touch;
  }
  .cba-hit-zone {
    -webkit-tap-highlight-color: transparent;
    touch-action: pan-x pan-y;
  }
  @media (min-width: 1024px) and (prefers-reduced-motion: no-preference) {
    .cba-chart-inview .cba-line-solid {
      stroke-dasharray: 1400;
      animation: cbaDrawStroke 1050ms ease-out both;
    }
    .cba-chart-pending .cba-line-solid {
      stroke-dasharray: 1400;
      stroke-dashoffset: 1400;
    }
    .cba-chart-pending .cba-line-dotted {
      opacity: 0;
    }
    .cba-chart-inview .cba-line-dotted {
      opacity: 1;
      transition: opacity 600ms ease-out 160ms;
    }
    .cba-chart-pending .cba-marker {
      opacity: 0;
    }
    .cba-chart-inview .cba-marker {
      transform-box: fill-box;
      transform-origin: center;
      animation: cbaNodeFade 320ms ease-out both;
    }
  }
  @keyframes cbaDrawStroke {
    from { stroke-dashoffset: 1400; }
    to   { stroke-dashoffset: 0; }
  }
  @keyframes cbaNodeFade {
    from { opacity: 0; transform: scale(0.75); }
    to   { opacity: 1; transform: scale(1); }
  }
`;

function findShare(items: DistributionItem[], matchKeys: string[]): string | null {
  const normalized = new Map<string, string>();
  for (const item of items) {
    normalized.set(item.label.trim().toUpperCase(), item.percentage);
  }
  for (const key of matchKeys) {
    const found = normalized.get(key);
    if (found) return found;
  }
  return null;
}

/**
 * Straight connected line segments between the existing data points (modern
 * financial/analytics line chart style), optionally extended linearly to the
 * left and right plot boundaries along the first and last segment slopes
 * without adding data points or changing displayed values.
 */
function buildLinearPath(
  points: Array<{ x: number; y: number }>,
  bounds?: { left: number; right: number; top: number; bottom: number }
): string {
  if (points.length === 0) return '';
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;

  const clampY = (y: number) =>
    bounds ? Math.max(bounds.top, Math.min(bounds.bottom, y)) : y;

  const segments: string[] = [];
  const first = points[0];
  const second = points[1];

  if (bounds && bounds.left < first.x) {
    const leftSlope = (second.y - first.y) / (second.x - first.x);
    const startY = clampY(first.y - leftSlope * (first.x - bounds.left));
    segments.push(`M ${bounds.left.toFixed(2)} ${startY.toFixed(2)}`);
    segments.push(`L ${first.x.toFixed(2)} ${first.y.toFixed(2)}`);
  } else {
    segments.push(`M ${first.x.toFixed(2)} ${first.y.toFixed(2)}`);
  }

  for (let i = 1; i < points.length; i++) {
    segments.push(`L ${points[i].x.toFixed(2)} ${points[i].y.toFixed(2)}`);
  }

  const last = points[points.length - 1];
  const prev = points[points.length - 2];

  if (bounds && bounds.right > last.x) {
    const rightSlope = (last.y - prev.y) / (last.x - prev.x);
    const endY = clampY(last.y + rightSlope * (bounds.right - last.x));
    segments.push(`L ${bounds.right.toFixed(2)} ${endY.toFixed(2)}`);
  }

  return segments.join(' ');
}

/**
 * Step-like SVG path (horizontal segments across each column zone joined by
 * vertical transitions at the zone dividers) matching the reference target line.
 */
function buildStepPath(points: Array<{ y: number }>): string {
  if (points.length === 0) return '';
  const segments: string[] = [];

  points.forEach((pt, idx) => {
    const xStart = xForZoneLeft(idx);
    const xEnd = xStart + COL_WIDTH;
    if (idx === 0) {
      segments.push(`M ${xStart.toFixed(2)} ${pt.y.toFixed(2)}`);
    } else {
      segments.push(`L ${xStart.toFixed(2)} ${pt.y.toFixed(2)}`);
    }
    segments.push(`L ${xEnd.toFixed(2)} ${pt.y.toFixed(2)}`);
  });

  return segments.join(' ');
}

// Decorative vertical offset (in percentage-axis units) placing the gold dashed
// Part-Time step line cleanly above Full-Time (67% max) and below top industry labels.
// Preserves underlying percentage values, endpoint label ("Part-Time 29%"), and tooltip data.
const PART_TIME_VISUAL_OFFSET = 55;

const PLOT_BOUNDS = {
  left: PLOT_LEFT,
  right: PLOT_RIGHT,
  top: PLOT_TOP,
  bottom: PLOT_BOTTOM,
};
function buildSeriesGeometry(
  zoneConfigs: Array<{ partTime: number; internship: number; fullTime: number }>
): Record<SeriesConfig['id'], { points: Array<{ x: number; y: number; value: number }>; path: string }> {
  return SERIES.reduce((acc, series) => {
    const pts = zoneConfigs.map((cMeta, idx) => ({
      x: xForCenter(idx),
      y: yForPct(
        series.id === 'partTime'
          ? cMeta[series.id] + PART_TIME_VISUAL_OFFSET
          : cMeta[series.id]
      ),
      value: cMeta[series.id],
    }));
    acc[series.id] = {
      points: pts,
      path:
        series.id === 'partTime'
          ? buildStepPath(pts)
          : buildLinearPath(pts, PLOT_BOUNDS),
    };
    return acc;
  }, {} as Record<SeriesConfig['id'], { points: Array<{ x: number; y: number; value: number }>; path: string }>);
}

const STATIC_SERIES_PATHS = buildSeriesGeometry(COUNTRY_CONFIG);

// Memoized static legend — never re-renders on hover/focus
const ChartLegend = memo(function ChartLegend() {
  return (
    <div
      className="flex flex-wrap items-center gap-x-7 gap-y-2 mb-5"
      aria-label="Chart legend"
    >
      {SERIES.map((series) => (
        <div key={series.id} className="inline-flex items-center gap-2.5">
          <svg width="28" height="12" viewBox="0 0 28 12" aria-hidden="true">
            <line
              x1="1"
              y1="6"
              x2="27"
              y2="6"
              stroke={series.color}
              strokeWidth={series.strokeWidth}
              strokeDasharray={series.dashArray}
              strokeLinecap={series.dashArray ? 'butt' : 'round'}
            />
            {series.showMarkers && (
              <circle
                cx="14"
                cy="6"
                r="3.25"
                fill={series.color}
                stroke="#FFFFFF"
                strokeWidth="1.25"
              />
            )}
          </svg>
          <span className="text-[12.5px] sm:text-[13px] font-medium text-[#111827] tracking-[0.005em]">
            {series.label}
          </span>
        </div>
      ))}
    </div>
  );
});

// Memoized static SVG layers — gridlines, dividers, industry labels, line paths,
// base markers, and right-edge labels never re-render when tooltip state changes.
const ChartStaticLayer = memo(function ChartStaticLayer({
  zones,
  seriesData,
  endpointLabels,
}: {
  zones: ZoneDatum[];
  seriesData: SeriesDataMap;
  endpointLabels?: { partTime: string; fullTime: string; internship: string };
}) {
  const lastFull = seriesData.fullTime.points[zones.length - 1];
  const lastIntern = seriesData.internship.points[zones.length - 1];
  const lastPart = seriesData.partTime.points[zones.length - 1];

  return (
    <>
      {/* Clean Light Horizontal Gridlines & Percentage Y-Axis Ticks */}
      {Y_TICKS.map((tick) => {
        const y = yForPct(tick);
        return (
          <g key={tick}>
            <line
              x1={PLOT_LEFT}
              y1={y}
              x2={PLOT_RIGHT}
              y2={y}
              stroke={tick === 0 ? BRAND.axisLine : BRAND.gridLine}
              strokeWidth="1"
            />
            <text
              x={PLOT_LEFT - 12}
              y={y + 4}
              textAnchor="end"
              fontSize="11.5"
              fill={BRAND.axisText}
              fontWeight="400"
            >
              {tick}%
            </text>
          </g>
        );
      })}

      {/* Subtle Grey Vertical Dotted Zone Separators */}
      {zones.map((z, idx) => (
        <line
          key={`divider-${z.key}`}
          x1={xForZoneLeft(idx)}
          y1={PLOT_TOP}
          x2={xForZoneLeft(idx)}
          y2={PLOT_BOTTOM}
          stroke={idx === 0 ? BRAND.axisLine : BRAND.dividerLine}
          strokeWidth="1"
          strokeDasharray={idx === 0 ? undefined : '3 4'}
        />
      ))}
      <line
        x1={PLOT_RIGHT}
        y1={PLOT_TOP}
        x2={PLOT_RIGHT}
        y2={PLOT_BOTTOM}
        stroke={BRAND.dividerLine}
        strokeWidth="1"
        strokeDasharray="3 4"
      />

      {/* Six Industry Labels Integrated Neatly Across Upper Plot Area */}
      {zones.map((z, idx) => (
        <text
          key={`industry-${z.key}`}
          x={xForZoneLeft(idx) + 12}
          y={PLOT_TOP + 16}
          textAnchor="start"
          fontSize="11"
          fontWeight="700"
          fill={BRAND.headingText}
          letterSpacing="0.01em"
        >
          {z.index} &middot; {z.industry}
        </text>
      ))}

      {/* Three Distinct Connected Lines (Part-Time Gold Dashed Step / Full-Time Solid Linear / Internship Solid Linear) */}
      {PAINT_ORDER_SERIES.map((series, sIdx) => {
        const { path, points } = seriesData[series.id];
        const isSolid = !series.dashArray;
        return (
          <g key={series.id}>
            <path
              d={path}
              fill="none"
              stroke={series.color}
              strokeWidth={series.strokeWidth}
              strokeDasharray={series.dashArray}
              strokeLinecap={isSolid ? 'round' : 'butt'}
              strokeLinejoin={isSolid ? 'round' : 'miter'}
              className={isSolid ? 'cba-line-solid' : 'cba-line-dotted'}
            />
            {series.showMarkers &&
              points.map((pt, idx) => (
                <circle
                  key={pt.zone.key}
                  cx={pt.x}
                  cy={pt.y}
                  r="4.25"
                  fill={series.color}
                  stroke="#FFFFFF"
                  strokeWidth="2"
                  className="cba-marker"
                  style={{ animationDelay: `${220 + idx * 65 + sIdx * 70}ms` }}
                />
              ))}
          </g>
        );
      })}

      {/* Right-Edge Endpoint Labels Aligned Neatly With Lines */}
      <g>
        <text
          x={PLOT_RIGHT + 14}
          y={lastPart.y + 4}
          fontSize="12.5"
          fontWeight="700"
          fill={BRAND.goldText}
        >
          {endpointLabels ? endpointLabels.partTime : `Part-Time ${lastPart.value}%`}
        </text>
        <text
          x={PLOT_RIGHT + 14}
          y={lastFull.y + 4}
          fontSize="12.5"
          fontWeight="700"
          fill={BRAND.deepBurgundy}
        >
          {endpointLabels ? endpointLabels.fullTime : `Full-Time ${lastFull.value}%`}
        </text>
        <text
          x={PLOT_RIGHT + 14}
          y={lastIntern.y + 4}
          fontSize="12.5"
          fontWeight="700"
          fill={BRAND.primary}
        >
          {endpointLabels ? endpointLabels.internship : `Internship ${lastIntern.value}%`}
        </text>
      </g>
    </>
  );
});

const CbaPlacementChart: React.FC<CbaPlacementChartProps> = ({
  experienceData,
  backgroundData,
  inView,
  config,
}) => {
  const showVerifiedPercentages = config ? config.showVerifiedPercentages : true;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const chartRef = useRef<HTMLDivElement | null>(null);
  const isMouseHoverRef = useRef(false);
  const isPointerInteractionRef = useRef(false);

  // Close tapped mobile/tablet selection when tapping outside the chart
  useEffect(() => {
    if (activeIndex === null) return;
    const onOutsidePointerDown = (event: PointerEvent) => {
      if (
        chartRef.current &&
        event.target instanceof Node &&
        !chartRef.current.contains(event.target)
      ) {
        isPointerInteractionRef.current = false;
        setActiveIndex(null);
      }
    };
    document.addEventListener('pointerdown', onOutsidePointerDown, { passive: true });
    return () => document.removeEventListener('pointerdown', onOutsidePointerDown);
  }, [activeIndex]);

  const zones = useMemo<ZoneDatum[]>(() => {
    if (config) {
      return config.zones.map((zMeta, idx) => ({
        index: idx + 1,
        key: zMeta.display.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        country: zMeta.display,
        reportedCountryShare: null,
        industry: zMeta.industry,
        partTime: zMeta.partTime,
        internship: zMeta.internship,
        fullTime: zMeta.fullTime,
        focus: zMeta.focus,
        originalExperience: experienceData[idx],
        originalBackground: backgroundData[idx],
      }));
    }
    return COUNTRY_CONFIG.map((cMeta, idx) => {
      const iMeta = INDUSTRY_CONFIG[idx];
      return {
        index: idx + 1,
        key: cMeta.display.toLowerCase().replace(/\s+/g, '-'),
        country: cMeta.display,
        reportedCountryShare: findShare(experienceData, cMeta.matchKeys),
        industry: iMeta.display,
        partTime: cMeta.partTime,
        internship: cMeta.internship,
        fullTime: cMeta.fullTime,
      };
    });
  }, [backgroundData, config, experienceData]);

  const seriesData = useMemo<SeriesDataMap>(() => {
    const geometry = config ? buildSeriesGeometry(config.zones) : STATIC_SERIES_PATHS;
    return SERIES.reduce((acc, series) => {
      const base = geometry[series.id];
      acc[series.id] = {
        path: base.path,
        points: base.points.map((pt, idx) => ({
          ...pt,
          zone: zones[idx],
        })),
      };
      return acc;
    }, {} as SeriesDataMap);
  }, [config, zones]);

  const handleClearActive = useCallback(() => {
    isMouseHoverRef.current = false;
    setActiveIndex(null);
  }, []);
  const handlePointerEnterZone = useCallback(
    (idx: number, event: React.PointerEvent<SVGRectElement>) => {
      if (event.pointerType === 'mouse' && window.innerWidth >= 1024) {
        isMouseHoverRef.current = true;
        setActiveIndex(idx);
      }
    },
    []
  );
  const handlePointerLeaveZone = useCallback(
    (event: React.PointerEvent<SVGRectElement>) => {
      if (event.pointerType === 'mouse' && window.innerWidth >= 1024) {
        isMouseHoverRef.current = false;
        setActiveIndex(null);
      }
    },
    []
  );
  const handleZonePointerDown = useCallback(() => {
    isPointerInteractionRef.current = true;
  }, []);
  const handleZonePointerCancel = useCallback(() => {
    isPointerInteractionRef.current = false;
  }, []);
  const handleZoneClick = useCallback((idx: number) => {
    isPointerInteractionRef.current = false;
    if (window.innerWidth >= 1024 && isMouseHoverRef.current) {
      setActiveIndex(idx);
      return;
    }
    setActiveIndex((prev) => (prev === idx ? null : idx));
  }, []);
  const handleZoneKeyDown = useCallback(
    (idx: number, event: React.KeyboardEvent<SVGRectElement>) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        setActiveIndex((prev) => (prev === idx ? null : idx));
      } else if (event.key === 'Escape') {
        setActiveIndex(null);
      }
    },
    []
  );
  const handleZoneFocus = useCallback((idx: number) => {
    if (!isPointerInteractionRef.current) {
      setActiveIndex(idx);
    }
  }, []);
  const handleZoneBlur = useCallback(() => {
    if (!isPointerInteractionRef.current) {
      handleClearActive();
    }
  }, [handleClearActive]);
  const activeZone = activeIndex !== null ? zones[activeIndex] : null;

  return (
    <div
      ref={chartRef}
      className="w-full bg-white border-t border-gray-200 px-4 sm:px-6 lg:px-8 pt-6 pb-6 mt-4 sm:mt-6 lg:mt-[30px]"
    >
      <style>{CHART_KEYFRAMES}</style>

      <ChartLegend />

      {/* Mobile & Tablet fixed readout / hint slot (never clipped by horizontal scroll, zero CLS) */}
      <div className="lg:hidden min-h-[34px] mb-2 flex items-center">
        {activeZone ? (
          <div className="w-full flex items-center justify-between gap-2 rounded border border-gray-200 bg-gray-50/80 px-2.5 py-1.5 text-[11px]">
            {showVerifiedPercentages ? (
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 min-w-0">
                <span className="font-bold text-[#111827]">{activeZone.country}</span>
                <span className="inline-flex items-center gap-1 font-semibold text-[#8A6B11] tabular-nums whitespace-nowrap">
                  <span className="w-2 border-t-2 border-dashed border-[#B08916] inline-block" aria-hidden="true" />
                  {activeZone.partTime}%
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-[#6E0222] tabular-nums whitespace-nowrap">
                  <span className="w-2 h-0.5 bg-[#6E0222] inline-block" aria-hidden="true" />
                  {activeZone.fullTime}%
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-[#B30437] tabular-nums whitespace-nowrap">
                  <span className="w-2 h-0.5 bg-[#B30437] inline-block" aria-hidden="true" />
                  {activeZone.internship}%
                </span>
              </div>
            ) : (
              <div className="min-w-0 space-y-0.5">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                  <span className="font-bold text-[#111827]">
                    {activeZone.industry} &middot; {activeZone.country}
                  </span>
                  {activeZone.originalExperience && (
                    <span className="font-semibold text-[#6E0222] tabular-nums whitespace-nowrap">
                      Exp ({formatDatasetLabel(activeZone.originalExperience.label)}): {activeZone.originalExperience.percentage}
                    </span>
                  )}
                  {activeZone.originalBackground && (
                    <span className="font-semibold text-[#B30437] tabular-nums whitespace-nowrap">
                      Bg ({formatDatasetLabel(activeZone.originalBackground.label)}): {activeZone.originalBackground.percentage}
                    </span>
                  )}
                </div>
                {activeZone.focus && (
                  <p className="text-[10.5px] text-[#5F6368] leading-tight">
                    {activeZone.focus}
                  </p>
                )}
              </div>
            )}
            <button
              type="button"
              onClick={handleClearActive}
              aria-label={config ? 'Clear selected track' : 'Clear selected country'}
              className="cba-hit-zone shrink-0 px-1.5 py-0.5 text-[13px] leading-none font-bold text-[#5F6368] hover:text-[#111827] cursor-pointer"
            >
              &times;
            </button>
          </div>
        ) : (
          <p className="text-[11px] font-medium text-[#5F6368]">
            {config
              ? config.emptySelectionHint
              : 'Swipe horizontally to view all countries · Tap any country for details'}
          </p>
        )}
      </div>

      {/* Independent Horizontal Scroll Container (smooth native touch scrolling) */}
      <div className="cba-scroll-area relative w-full overflow-x-auto overscroll-x-contain scrollbar-none">
        <div
          className={`min-w-[880px] lg:min-w-0 relative ${
            inView ? 'cba-chart-inview' : 'cba-chart-pending'
          }`}
        >
          <svg
            viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
            className="w-full h-auto block select-none"
            role="img"
            aria-label={
              config
                ? config.ariaLabel
                : 'Three-line placement percentage graph across Qatar, India, Dubai, Saudi Arabia, Singapore, and Canada showing Full-Time Internship (ending at 67%), Internship (ending at 48%), and Part-Time Internship (ending at 29%), grouped under Consultancy, Accountancy, Marketing, Entrepreneurship, Finance, and Product.'
            }
          >
            {/* Active column highlight sits beneath static lines */}
            {activeIndex !== null && (
              <rect
                x={xForZoneLeft(activeIndex) + 0.5}
                y={PLOT_TOP}
                width={COL_WIDTH - 1}
                height={PLOT_HEIGHT}
                fill={BRAND.hoverTint}
              />
            )}

            <ChartStaticLayer
              zones={zones}
              seriesData={seriesData}
              endpointLabels={config?.endpointLabels}
            />

            {/* Lightweight active-marker emphasis overlay (only renders for series with markers) */}
            {activeIndex !== null &&
              PAINT_ORDER_SERIES.map((series) => {
                if (!series.showMarkers) return null;
                const pt = seriesData[series.id].points[activeIndex];
                if (!pt) return null;
                return (
                  <g key={`active-${series.id}`} pointerEvents="none">
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r="8.5"
                      fill={series.color}
                      fillOpacity="0.12"
                    />
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r="5.25"
                      fill={series.color}
                      stroke="#FFFFFF"
                      strokeWidth="2"
                    />
                  </g>
                );
              })}

            {/* X-Axis Country Labels (no 'COUNTRIES' title beneath) */}
            {zones.map((z, idx) => {
              const cx = xForCenter(idx);
              const isActive = activeIndex === idx;
              return (
                <g key={`country-${z.key}`}>
                  <line
                    x1={cx}
                    y1={PLOT_BOTTOM}
                    x2={cx}
                    y2={PLOT_BOTTOM + 4}
                    stroke={isActive ? BRAND.primary : BRAND.dividerLine}
                    strokeWidth="1"
                  />
                  <text
                    x={cx}
                    y={PLOT_BOTTOM + 21}
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight={isActive ? '700' : '500'}
                    fill={isActive ? BRAND.primary : BRAND.axisText}
                  >
                    {z.country}
                  </text>
                </g>
              );
            })}

            {/* Interactive Hover / Tap / Keyboard Focus Hit Zones */}
            {zones.map((z, idx) => (
              <rect
                key={`hit-${z.key}`}
                x={xForZoneLeft(idx)}
                y={PLOT_TOP}
                width={COL_WIDTH}
                height={PLOT_HEIGHT + 28}
                fill="transparent"
                className="cba-hit-zone cursor-pointer outline-none"
                tabIndex={0}
                role="button"
                aria-pressed={activeIndex === idx}
                aria-label={
                  showVerifiedPercentages
                    ? `${z.country}: Full-Time ${z.fullTime}%, Internship ${z.internship}%, Part-Time ${z.partTime}%${z.reportedCountryShare ? ` (reported share: ${z.reportedCountryShare})` : ''}`
                    : `${z.industry} (${z.country})${z.originalExperience ? `, Work Exp. ${formatDatasetLabel(z.originalExperience.label)}: ${z.originalExperience.percentage}` : ''}${z.originalBackground ? `, Background ${formatDatasetLabel(z.originalBackground.label)}: ${z.originalBackground.percentage}` : ''}. ${z.focus ?? ''}`
                }
                onPointerDown={handleZonePointerDown}
                onPointerCancel={handleZonePointerCancel}
                onPointerEnter={(e) => handlePointerEnterZone(idx, e)}
                onPointerLeave={handlePointerLeaveZone}
                onClick={() => handleZoneClick(idx)}
                onKeyDown={(e) => handleZoneKeyDown(idx, e)}
                onFocus={() => handleZoneFocus(idx)}
                onBlur={handleZoneBlur}
              />
            ))}
          </svg>

          {/* Desktop floating tooltip (mobile/tablet uses the fixed unclipped readout bar above) */}
          {activeIndex !== null && activeZone && (
            <div
              className="hidden lg:block pointer-events-none absolute top-11 z-10 w-56 rounded border border-gray-200 bg-white px-3.5 py-2.5 shadow-sm"
              style={{
                left:
                  activeIndex >= 3
                    ? `calc(${((xForCenter(activeIndex) - 230) / SVG_WIDTH) * 100}%)`
                    : `calc(${((xForCenter(activeIndex) + 16) / SVG_WIDTH) * 100}%)`,
              }}
            >
              <p className="text-xs font-bold text-[#111827] pb-1.5 mb-1.5 border-b border-gray-100">
                {showVerifiedPercentages ? activeZone.country : `${activeZone.industry} · ${activeZone.country}`}
              </p>
              {showVerifiedPercentages ? (
                <div className="space-y-1 text-[11.5px]">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-[#5F6368]">
                      <span className="w-2.5 border-t-2 border-dashed border-[#B08916] inline-block" />
                      Part-Time
                    </span>
                    <span className="font-bold text-[#8A6B11]">{activeZone.partTime}%</span>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-[#5F6368]">
                      <span className="w-2.5 h-0.5 bg-[#6E0222] inline-block" />
                      Full-Time
                    </span>
                    <span className="font-bold text-[#6E0222]">{activeZone.fullTime}%</span>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-[#5F6368]">
                      <span className="w-2.5 h-0.5 bg-[#B30437] inline-block" />
                      Internship
                    </span>
                    <span className="font-bold text-[#B30437]">{activeZone.internship}%</span>
                  </div>
                </div>
              ) : (
                <div className="space-y-2 text-[11.5px]">
                  {activeZone.focus && (
                    <p className="text-[#374151] leading-snug">{activeZone.focus}</p>
                  )}
                  {(activeZone.originalExperience || activeZone.originalBackground) && (
                    <div className="pt-1.5 border-t border-gray-100 space-y-1">
                      <p className="text-[9.5px] font-bold uppercase tracking-[0.07em] text-[#5F6368]">
                        Original Cohort Data
                      </p>
                      {activeZone.originalExperience && (
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[#5F6368] truncate">
                            Exp. ({formatDatasetLabel(activeZone.originalExperience.label)})
                          </span>
                          <span className="font-bold text-[#6E0222] tabular-nums shrink-0">
                            {activeZone.originalExperience.percentage}
                          </span>
                        </div>
                      )}
                      {activeZone.originalBackground && (
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[#5F6368] truncate">
                            Bg. ({formatDatasetLabel(activeZone.originalBackground.label)})
                          </span>
                          <span className="font-bold text-[#B30437] tabular-nums shrink-0">
                            {activeZone.originalBackground.percentage}
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                  <p className="text-[10px] font-medium text-[#8A6B11] leading-tight">
                    3-line track trends are illustrative &middot; Percentages from original cohort dataset
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Subtle one-line transparency note (no summary boxes) */}
      <p className="mt-3 text-[11px] text-[#5F6368]">
        {config
          ? config.footnote
          : 'Illustrative percentage curves by internship type across countries; not verified tier-wise company outcomes.'}
      </p>
    </div>
  );
};

export default memo(CbaPlacementChart);
