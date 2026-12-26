"use client";

import dynamic from "next/dynamic";
import LazyMount from "@/components/shared/LazyMount";

// SectionSkeleton placeholder — mirrored from page.tsx
import { facultyCategories, facultyMembers } from "@/data/faculty";
import { homeStudentCategories, homeStudents } from "@/data/students";
import WorldImmersion from "@/components/home/WorldImmersion";

const SectionSkeleton = ({ height = "h-96" }: { height?: string }) => (
  <div className={`${height} w-full animate-pulse bg-gray-50 rounded`} />
);

// All below-fold components that need ssr:false must live in a Client Component
const HandsOn = dynamic(
  () => import("@/components/home/Handson"),
  { ssr: false, loading: () => <SectionSkeleton height="h-64" /> }
);
const HandsOnLearningComponent = dynamic(
  () => import("@/components/home/HandsOnLearningComponent"),
  { ssr: false, loading: () => <SectionSkeleton /> }
);
const FacultyModel = dynamic(
  () => import("@/components/home/FacultyModel"),
  { ssr: false, loading: () => <SectionSkeleton height="h-80" /> }
);
const OneSpaceForEveryTeam = dynamic(
  () => import("@/components/home/OneSpaceForEveryTeam"),
  { ssr: false, loading: () => <SectionSkeleton height="h-64" /> }
);
const StudentModel = dynamic(
  () => import("@/components/home/StudentModel"),
  { ssr: false, loading: () => <SectionSkeleton height="h-80" /> }
);
const StrategicExpansion = dynamic(
  () => import("@/components/home/StrategicExpansion"),
  { ssr: false, loading: () => <SectionSkeleton /> }
);
const FirstStepSuccessComponent = dynamic(
  () => import("@/components/home/FirstStepSuccessComponent"),
  { ssr: false, loading: () => <SectionSkeleton /> }
);
const NewsSliderComponent = dynamic(
  () => import("@/components/NewsSliderComponent"),
  { ssr: false, loading: () => <SectionSkeleton height="h-80" /> }
);
const ProgrammesPlaceholder = () => (
  <div id="programmes" className="scroll-mt-24">
    <SectionSkeleton />
  </div>
);

const OurProgrammesSection = dynamic(
  () => import("@/components/home/OurProgrammesSection"),
  { ssr: false, loading: ProgrammesPlaceholder }
);
const BuiltByHarvard = dynamic(
  () => import("@/components/home/BuiltByHarvard"),
  { ssr: false }
);
const HomeBottomCardsCarousel = dynamic(
  () => import("@/components/home/HomeBottomCardsCarousel"),
  { ssr: false }
);

import SectionWrapper from "@/components/shared/SectionWrapper";
const LayoutBanner = dynamic(() => import("@/components/shared/LayoutBanner"));

export default function BelowFoldSections() {
  return (
    <>
      <LazyMount fallback={<SectionSkeleton height="h-64" />}>
        <SectionWrapper hideCorners={"all"} borderBottom={false}>
          <HandsOn />
        </SectionWrapper>
      </LazyMount>

      <LazyMount fallback={<ProgrammesPlaceholder />}>
        <SectionWrapper hideCorners={"all"}>
          <OurProgrammesSection />
        </SectionWrapper>
      </LazyMount>


      <LazyMount fallback={<SectionSkeleton />}>
        <SectionWrapper corners={{ br: { variant: "icon" } }} hideCorners={["tr", "bl"]} borderBottom={false}>
          <BuiltByHarvard />
        </SectionWrapper>
      </LazyMount>

      <LazyMount fallback={<SectionSkeleton />}>
        <SectionWrapper hideCorners={"all"}>
          <HandsOnLearningComponent />
        </SectionWrapper>
      </LazyMount>

      <LazyMount fallback={<SectionSkeleton height="h-80" />}>
        <SectionWrapper hideCorners={"all"}>
          <FacultyModel data={{
            eyebrow: "INSTRUCTORS & MENTORS at CHARTERs’ UNION",
            title: { prefix: "Learn from the", highlight: "Top 0.1% of Industry Practitioners" },
            subtitle: "At Charters' Union, your classroom is powered by top 1% business leaders, from  Harvard to Flipkart, from IISc to Google. Our Mentors don't just teach the playbook. They help to build it.",
            categories: facultyCategories,
            faculty: facultyMembers
          }} />
          <OneSpaceForEveryTeam />
        </SectionWrapper>
      </LazyMount>

      <LazyMount fallback={<SectionSkeleton />}>
        <SectionWrapper hideCorners={"all"}>
          <WorldImmersion />
        </SectionWrapper>
      </LazyMount>

      <LazyMount fallback={<SectionSkeleton height="h-80" />}>
        <SectionWrapper hideCorners={"all"}>
          <StudentModel data={{
            eyebrow: "CAREER OUTCOMES: INTERNSHIPS IN ACTION",
            title: { prefix: "Young Charters' at", highlight: " Global Companys'" },
            subtitle: "From day one, our students gain real client experience and build job-ready skills to lead, innovate, and excel in top Startup & MNCs.",
            categories: homeStudentCategories,
            students: homeStudents
          }} />
          <StrategicExpansion />
        </SectionWrapper>
      </LazyMount>

      <LazyMount fallback={<SectionSkeleton />}>
        <SectionWrapper hideCorners={"all"}>
          <FirstStepSuccessComponent />
        </SectionWrapper>
      </LazyMount>

      <LazyMount fallback={<SectionSkeleton height="h-80" />}>
        <SectionWrapper hideCorners={"all"}>
          <NewsSliderComponent />
        </SectionWrapper>
      </LazyMount>

      {/* Banner 2: Brochure */}
      <LazyMount fallback={<SectionSkeleton height="h-32" />}>
        <SectionWrapper hideCorners={"all"}>
          <LayoutBanner type="advisor" />
        </SectionWrapper>
      </LazyMount>

      <LazyMount fallback={<SectionSkeleton />}>
        <HomeBottomCardsCarousel />
      </LazyMount>
    </>
  );
}
