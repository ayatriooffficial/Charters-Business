"use client";
import React from "react";
import type { CurriculumSkillsData } from "@/data/programmes-data/types";

export default function CurriculumSkills({ data }: { data?: CurriculumSkillsData }) {
  if (!data) return null;

  return (
    <div className="mt-4 w-full flex flex-col items-center">
      <div className="w-full max-w-full flex flex-nowrap md:flex-wrap justify-start md:justify-center items-center gap-2 px-2 overflow-x-auto md:overflow-visible scrollbar-hide">
        {data.previewSkills.slice(0, 10).map((skill, index) => (
          <span
            key={index}
            className="shrink-0 whitespace-nowrap md:shrink md:whitespace-normal px-4 py-[3px] bg-[#F2F2F2] text-gray-800 text-sm font-medium rounded-full"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}
