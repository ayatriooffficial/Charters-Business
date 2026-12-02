import type { ComponentProps } from "react";
import type FacultyModel from "@/components/home/FacultyModel";
import type StudentModel from "@/components/home/StudentModel";
import type { Faculty } from "@/data/faculty";
import type { Programme } from "@/data/programmes-data/types";
import type { Student } from "@/data/students";

type FacultyData = Omit<NonNullable<ComponentProps<typeof FacultyModel>["data"]>, "faculty"> & {
  faculty?: Faculty[];
};

type StudentData = Omit<NonNullable<ComponentProps<typeof StudentModel>["data"]>, "students"> & {
  students?: Student[];
};

export function getFacultySection(data?: FacultyData) {
  if (!data) return undefined;
  const { eyebrow, title, subtitle, categories, faculty } = data;
  const visibleCategories = new Set(categories?.map(({ id }) => id));
  if (!categories?.[0]?.id) visibleCategories.add("leadership");
  const counts = new Map<string, number>();

  return {
    eyebrow,
    title,
    subtitle,
    categories,
    faculty: faculty?.filter(({ category }) => {
      const count = counts.get(category) ?? 0;
      if (!visibleCategories.has(category) || count >= 4) return false;
      counts.set(category, count + 1);
      return true;
    }).map(({ category, name, imageSrc }) => ({ category, name, imageSrc })),
  };
}

export function getStudentSection(data?: StudentData) {
  if (!data) return undefined;
  const { eyebrow, title, subtitle, categories, students } = data;

  return {
    eyebrow,
    title,
    subtitle,
    categories,
    students: students?.map(({
      id, name, batch, city, internship, researchPaper, caseStudies, imageSrc,
      linkedinUrl, category, courseCategory,
    }) => ({
      id, name, batch, city, internship, researchPaper, caseStudies, imageSrc,
      linkedinUrl, category, courseCategory,
    })),
  };
}

export function getLearnApplySection({ subtitle, categories, courseData }: Programme["learnApply"]) {
  return {
    subtitle,
    categories,
    courseData: Object.fromEntries(categories.map(({ id }) => [
      id,
      (courseData[id] ?? []).map(({ term, location, courses }) => ({
        term,
        location,
        courses: courses.slice(0, 4),
      })),
    ])),
  };
}

export function getLearningOutcomesSection(data: Programme["learningOutcomes"]) {
  if (!data) return undefined;
  return {
    ...data,
    items: data.items.map(({ title, description, highlight, subtitle, outcomes, salaryTable, mainImage }) => ({
      title, description, highlight, subtitle, outcomes, salaryTable,
      mainImage: salaryTable ? undefined : mainImage,
    })),
  };
}

export function getCertificateSection(data: Programme["certificateOverviewData"]) {
  if (!data) return undefined;
  const { worthItTitle, worthItDescriptionParagraphs, worthItReasons, ...visibleContent } = data;
  return visibleContent;
}

export function getPricingCard(data: NonNullable<Programme["assets"]>["pricing"]["pricingCard"]) {
  if (!data) return undefined;
  const { highlightText, highlightSuffix, viewPlansLabel, highlightFeatures, ...visibleContent } = data;
  return { ...visibleContent, highlightFeatures: (highlightFeatures ?? []).slice(0, 4) };
}
