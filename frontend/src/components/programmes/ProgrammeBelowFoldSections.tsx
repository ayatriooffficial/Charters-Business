"use client";

import type { ComponentProps } from "react";
import dynamic from "next/dynamic";
import LazyMount from "@/components/shared/LazyMount";
import SectionWrapper from "@/components/shared/SectionWrapper";
import type { Programme, ProgrammeAssetConfig } from "@/data/programmes-data/types";

const SectionSkeleton = ({ height = "h-96" }: { height?: string }) => (
  <div className={`${height} w-full animate-pulse bg-gray-50 rounded`} />
);

const TrackRecord = dynamic(() => import("@/components/programmes/TrackRecord"));
const CurriculumSection = dynamic(() => import("@/components/programmes/CurriculumSection"));
const AIDegreeProgram = dynamic(() => import("@/components/programmes/AIDegreeProgram"));
const CbaComparisonSection = dynamic(() => import("@/components/programmes/CbaComparisonSection"));
const WeekAtTetr = dynamic(() => import("@/components/programmes/WeekAtUnion"), { ssr: false, loading: () => <SectionSkeleton /> });
const FacultyModel = dynamic(() => import("@/components/home/FacultyModel"), { ssr: false, loading: () => <SectionSkeleton height="h-80" /> });
const LearnApplyReflectRepeat = dynamic(() => import("@/components/programmes/LearnApplyReflectRepeat"), { ssr: false, loading: () => <SectionSkeleton /> });
const StudentModel = dynamic(() => import("@/components/home/StudentModel"), { ssr: false, loading: () => <SectionSkeleton height="h-80" /> });
const LearningOutcomes = dynamic(() => import("@/components/home/LearningOutcomes"), { ssr: false, loading: () => <SectionSkeleton /> });
const PricingAndScholarshipSection = dynamic(() => import("@/components/programmes/PricingAndScholarshipSection"), { ssr: false, loading: () => <SectionSkeleton /> });
const FAQ = dynamic(() => import("@/components/programmes/FAQ"), { ssr: false, loading: () => <SectionSkeleton /> });
const CertificateOverview = dynamic(() => import("@/components/programmes/CertificateOverview"), { ssr: false, loading: () => <SectionSkeleton /> });

const LayoutBanner = dynamic(() => import("@/components/shared/LayoutBanner"));

type BelowFoldProgramme = Pick<
  Programme,
  "slug" | "curriculumSection" |
  "weekAtUnion" | "learnApply" | "faq" | "layoutBanner"
> & {
  assets?: Pick<
    ProgrammeAssetConfig,
    "chartTitles" | "hiredCompaniesBanner" | "campusImage" | "disclaimerText" |
    "academicPartnerLogo" | "internshipPartnerLogo" | "timetableImage"
  >;
  faculty?: ComponentProps<typeof FacultyModel>["data"];
  students?: ComponentProps<typeof StudentModel>["data"];
  learningOutcomes?: Omit<NonNullable<Programme["learningOutcomes"]>, "items"> & {
    items: Omit<NonNullable<Programme["learningOutcomes"]>["items"][number], "images">[];
  };
  certificateOverviewData?: ComponentProps<typeof CertificateOverview>["data"];
  pricingCard?: ComponentProps<typeof PricingAndScholarshipSection>["pricingCard"];
  trackRecord: Omit<Programme["trackRecord"], "companyLogos">;
  degreeProgram: Omit<Programme["degreeProgram"], "academicPartners" | "immersions">;
  scholarships: Pick<Programme["scholarships"][number], "id" | "title">[];
  scholarshipConfig?: { subtitle?: string };
};

export default function ProgrammeBelowFoldSections({ programme }: { programme: BelowFoldProgramme }) {
  return (
    <div className="md:border-x border-gray-200 max-w-[85rem] w-full md:w-[90%] mx-auto overflow-x-clip">
      <SectionWrapper hideCorners={"all"}>
        <TrackRecord data={programme.trackRecord} assets={programme.assets} />
      </SectionWrapper>

      {/* Banner 1: Placement Report */}
      <SectionWrapper hideCorners={"all"}>
        <LayoutBanner type="placement" bannerConfig={programme.layoutBanner} />
      </SectionWrapper>

      <SectionWrapper hideCorners={"all"}>
        <CurriculumSection data={programme.curriculumSection} slug={programme.slug} />
      </SectionWrapper>

      <SectionWrapper hideCorners={"all"}>
        <AIDegreeProgram data={programme.degreeProgram} assets={programme.assets} />
      </SectionWrapper>

      {programme.slug === "certified-business-accountant" && (
        <LazyMount fallback={<SectionSkeleton />}>
          <SectionWrapper hideCorners={"all"}>
            <CbaComparisonSection />
          </SectionWrapper>
        </LazyMount>
      )}

      <LazyMount fallback={<SectionSkeleton />}>
        <SectionWrapper hideCorners={"all"}>
          <WeekAtTetr data={programme.weekAtUnion} assets={programme.assets} />
        </SectionWrapper>
      </LazyMount>

      <LazyMount fallback={<SectionSkeleton height="h-80" />}>
        <SectionWrapper hideCorners={"all"} borderBottom={false}>
          <FacultyModel data={programme.faculty} />
        </SectionWrapper>
      </LazyMount>

      <LazyMount fallback={<SectionSkeleton />}>
        <SectionWrapper hideCorners={"all"} borderBottom={false}>
          <LearnApplyReflectRepeat data={programme.learnApply} />
        </SectionWrapper>
      </LazyMount>

      <LazyMount fallback={<SectionSkeleton height="h-80" />}>
        <SectionWrapper hideCorners={"all"} borderBottom={false}>
          <StudentModel data={programme.students} />
        </SectionWrapper>
      </LazyMount>

      <LazyMount fallback={<SectionSkeleton />}>
        <SectionWrapper hideCorners={"all"}>
          <LearningOutcomes data={programme.learningOutcomes} />
        </SectionWrapper>
      </LazyMount>

      {/* Banner 2: Brochure */}
      <LazyMount fallback={<SectionSkeleton height="h-32" />}>
        <SectionWrapper hideCorners={"all"}>
          <LayoutBanner type="brochure" bannerConfig={programme.layoutBanner} />
        </SectionWrapper>
      </LazyMount>

      <LazyMount fallback={<SectionSkeleton />}>
        <SectionWrapper hideCorners={"all"}>
          <PricingAndScholarshipSection
            pricingCard={programme.pricingCard}
            scholarships={programme.scholarships}
            scholarshipConfig={programme.scholarshipConfig}
            placementDownload={programme.layoutBanner?.placement}
          />
        </SectionWrapper>
      </LazyMount>

      {/* Banner 3: Advisor */}
      <LazyMount fallback={<SectionSkeleton height="h-32" />}>
        <SectionWrapper hideCorners={"all"}>
          <LayoutBanner type="advisor" bannerConfig={programme.layoutBanner} />
        </SectionWrapper>
      </LazyMount>

      <LazyMount fallback={<SectionSkeleton />}>
        <SectionWrapper hideCorners={"all"} borderBottom={false}>
          <FAQ data={programme.faq} />
        </SectionWrapper>
      </LazyMount>

      {programme.certificateOverviewData && (
        <LazyMount fallback={<SectionSkeleton />}>
          <SectionWrapper hideCorners={"all"}>
            <CertificateOverview data={programme.certificateOverviewData} />
          </SectionWrapper>
        </LazyMount>
      )}
    </div>
  );
}
