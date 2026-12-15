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

const cardHeadingClass = "text-sm font-semibold uppercase tracking-widest text-[#B30437]";
const buttonClass =
  "flex-1 basis-48 cursor-pointer px-4 py-2 text-base font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B30437]";

function PricingRow({ label, value, note }: ProgrammePricingRow) {
  return (
    <div className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-3">
      <dt className="font-semibold">{label}</dt>
      <dd className="text-right">
        <span>{value}</span>
        <p className="mt-0.5 text-sm leading-relaxed text-stone-600 sm:text-base">{note}</p>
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
      <div className="p-5 sm:p-8 @5xl:p-12">
        <div className="grid gap-8 @4xl:grid-cols-[minmax(0,1.13fr)_minmax(0,1fr)] @5xl:gap-12">
          <div className="flex flex-col">
            <h2 id={titleId} className="text-3xl leading-tight sm:text-4xl @5xl:text-[2rem]">
              {pricingCard.title}
            </h2>
            <p className="mt-3 text-5xl font-bold leading-none tracking-tight @5xl:text-[3rem]">
              {pricingCard.programmeFee} /month <span></span>
            </p>
            <p className="mt-4 text-2xl font-bold sm:text-3xl">{pricingCard.total}*</p>
            <p className="mt-3 text-md text-stone-600 sm:text-md">{pricingCard.feeBreakdown}</p>
            <ul role="list" className="mt-8 space-y-2.5 text-base font-semibold @5xl:mt-10 @5xl:text-lg">
              {pricingCard.highlightFeatures.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>

            <div className="mt-auto flex flex-wrap gap-4 pt-8">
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

          <div className="border border-stone-200 bg-white p-5 text-base sm:p-8 sm:text-lg @5xl:p-10">
            <h3 className={cardHeadingClass}>{pricingCard.payment.title}</h3>
            <dl className="mt-5 space-y-5 @5xl:space-y-6">
              {pricingCard.payment.rows.map((row) => (
                <PricingRow key={row.label} {...row} />
              ))}
            </dl>
            <p className="mt-5 text-sm leading-relaxed text-stone-600 sm:text-base">
              {pricingCard.payment.note}
            </p>
            <h3 className={`mt-4 border-t border-stone-200 pt-3 ${cardHeadingClass}`}>
              {pricingCard.refund.title}
            </h3>
            <dl className="mt-5">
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
