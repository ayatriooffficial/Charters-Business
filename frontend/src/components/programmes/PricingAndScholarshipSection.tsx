"use client";

import { useId, useState } from "react";
import dynamic from "next/dynamic";
import type {
  LayoutBannerConfig,
  ProgrammePricingCard,
  ProgrammePricingRow,
  ScholarshipData,
} from "@/data/programmes-data/types";
import { useFileDownload } from "@/hooks/useFileDownload";

const GlobalLoginModal = dynamic(() => import("@/components/shared/GlobalLoginModal"), {
  ssr: false,
});

interface PricingAndScholarshipSectionProps {
  pricingCard?: ProgrammePricingCard;
  scholarships?: Pick<ScholarshipData, "id" | "title">[];
  scholarshipConfig?: { subtitle?: string };
  placementDownload?: Pick<LayoutBannerConfig["placement"], "downloadUrl" | "downloadFilename">;
}

const cardHeadingClass = "text-xs font-semibold uppercase tracking-widest text-[#B30437] sm:text-sm";
const buttonClass =
  "flex-1 basis-48 cursor-pointer px-4 py-2 text-sm font-semibold sm:text-base focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B30437]";

function PricingRow({ label, value, note }: ProgrammePricingRow) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] gap-2 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-3">
      <dt className="font-semibold max-sm:leading-snug">{label}</dt>
      <dd className="text-right max-sm:leading-snug">
        <span>{value}</span>
        <p className="mt-0.5 text-xs leading-snug text-stone-600 sm:text-base sm:leading-relaxed">{note}</p>
      </dd>
    </div>
  );
}

export default function PricingAndScholarshipSection({
  pricingCard,
  scholarships = [],
  scholarshipConfig,
  placementDownload,
}: PricingAndScholarshipSectionProps) {
  const titleId = useId();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const { download, downloadError } = useFileDownload();

  if (!pricingCard) return null;

  return (
    <section aria-labelledby={titleId} className="@container bg-[#f0ede7] text-stone-900">
      <div className="p-4 sm:p-8 @5xl:p-12">
        <div className="grid gap-5 sm:gap-8 @4xl:grid-cols-[minmax(0,1.13fr)_minmax(0,1fr)] @5xl:gap-12">
          <div className="flex flex-col">
            <h2 id={titleId} className="text-xl leading-tight sm:text-4xl @5xl:text-[2rem]">
              {pricingCard.title}
            </h2>
            <p className="mt-1.5 text-3xl font-bold leading-tight tracking-tight sm:mt-3 sm:text-5xl sm:leading-none @5xl:text-[3rem]">
              {pricingCard.programmeFee} /month <span></span>
            </p>
            <p className="mt-2 text-lg font-bold sm:mt-4 sm:text-3xl">{pricingCard.total}*</p>
            <p className="mt-1.5 text-xs max-sm:leading-snug text-stone-600 sm:mt-3 sm:text-base">{pricingCard.feeBreakdown}</p>
            <ul role="list" className="mt-5 space-y-2 text-sm font-semibold max-sm:leading-snug sm:mt-8 sm:space-y-2.5 sm:text-base @5xl:mt-10 @5xl:text-lg">
              {pricingCard.highlightFeatures.map((feature) => (
                <li key={feature} className="break-words">{feature}</li>
              ))}
            </ul>

            <div className="mt-auto flex flex-wrap gap-2.5 pt-5 sm:gap-4 sm:pt-8">
              <button
                type="button"
                onClick={() => setShowLoginModal(true)}
                className={`${buttonClass} bg-black text-white hover:bg-stone-800`}
              >
                {pricingCard.ctaPrimary}
              </button>
              {placementDownload?.downloadUrl && (
                <button
                  type="button"
                  onClick={() => void download(placementDownload.downloadUrl, placementDownload.downloadFilename)}
                  className={`${buttonClass} bg-white text-[#B30437] hover:bg-stone-100`}
                >
                  {pricingCard.ctaSecondary}
                </button>
              )}
            </div>
          </div>

          <div className="border border-stone-200 bg-white p-4 text-sm sm:p-8 sm:text-lg @5xl:p-10">
            <h3 className={cardHeadingClass}>{pricingCard.payment.title}</h3>
            <dl className="mt-3.5 space-y-3.5 sm:mt-5 sm:space-y-5 @5xl:space-y-6">
              {pricingCard.payment.rows.map((row) => (
                <PricingRow key={row.label} {...row} />
              ))}
            </dl>
            <p className="mt-3.5 text-xs leading-snug text-stone-600 sm:mt-5 sm:text-base sm:leading-relaxed">
              {pricingCard.payment.note}
            </p>
            <h3 className={`mt-3.5 border-t border-stone-200 pt-3 sm:mt-4 ${cardHeadingClass}`}>
              {pricingCard.refund.title}
            </h3>
            <dl className="mt-3 sm:mt-5">
              <PricingRow {...pricingCard.refund.row} />
            </dl>
          </div>
        </div>

        {/* {(scholarshipConfig?.subtitle || scholarships.length > 0) && (
          <div className="mt-8 border-t border-stone-300 pt-6">
            {scholarshipConfig?.subtitle && (
              <h3 className="text-xl font-bold sm:text-2xl">{scholarshipConfig.subtitle}</h3>
            )}
            {scholarships.length > 0 && (
              <ul role="list" className="mt-4 space-y-2 text-sm text-stone-800 sm:text-base">
                {scholarships.map(({ id, title }) => (
                  <li key={id}>{title}</li>
                ))}
              </ul>
            )}
          </div>
        )} */}
      </div>

      {downloadError}
      {showLoginModal && (
        <GlobalLoginModal isOpen={showLoginModal} onClose={() => setShowLoginModal(false)} />
      )}
    </section>
  );
}
