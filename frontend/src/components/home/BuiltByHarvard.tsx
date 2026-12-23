
import { memo } from "react";
import Image from "next/image";
import HighlightText from "@/components/shared/HighlightObserver";

function BuiltByHarvard() {
  return (
    <section
      className="relative text-black py-8 sm:py-10 px-[25px] sm:px-[25px] md:px-[65px] lg:px-[65px] mt-[70px] md:py-16 mb-16"
      role="region"
      aria-labelledby="trusted-companies-heading"
    >
      {/* Full-width background */}
      <div
        className="absolute inset-0 bg-[#F6F4F2] -z-10"
        style={{
          width: "100vw",
          left: "50%",
          transform: "translateX(-50%)",
        }}
      />

      {/* Heading */}
      <div className="text-center mb-8 sm:mb-10">
        <h2
          id="trusted-companies-heading"
          className="leading-none text-black text-2xl sm:text-3xl md:text-[35px] font-semibold pb-[17px]"
        >
          The most{" "}
          <HighlightText className="mx-2 font-semibold">
            Innovative Job-Ready
          </HighlightText>{" "}
          Institution
        </h2>

        <p className="text-[#5f6368] text-sm sm:text-base md:text-lg max-w-4xl mx-auto leading-relaxed px-4">
          Global leaders partner with Harvard to drive workforce transformation
          and unlock their organization&apos;s full potential through cutting-edge
          tech skills.
        </p>
      </div>

      {/* Card */}
      <div className="bg-white p-4 sm:p-4 md:p-6 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Left Section */}
          <div className=" pb-4 sm:pb-4 md:pb-2 lg:pb-2">
            <h3 className="text-lg sm:text-[16px] md:text-[18px] font-semibold text-black mb-2 sm:mb-4 text-center">
              Built by alumni from{" "}
            </h3>


            <div className="w-full h-32 sm:h-38 border-r border-[#efefef] relative group">
              <Image
                src="https://res.cloudinary.com/ducgcl4dg/image/upload/v1784539837/charters_alumni_from_stfaaa.avif"
                alt="Built by alumni"
                fill
                className="object-contain"
              />
            </div>
          </div>

          {/* Right Section */}
          <div className="lg:pl-6">
            <h3 className="text-lg sm:text-[16px] md:text-[18px] font-semibold text-black mb-2 sm:mb-4 text-center">
              Curriculum design base on
            </h3>

            <div className="w-full h-32 sm:h-38 relative group">
              <Image
                src="https://res.cloudinary.com/ducgcl4dg/image/upload/v1784539836/curriculum_design_base_on_r3bltb.avif"
                alt="companies"
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default memo(BuiltByHarvard);