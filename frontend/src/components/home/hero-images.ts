export const desktopHeroMedia = "(min-width: 768px)";

export const desktopHeroImage =
  "https://res.cloudinary.com/ducgcl4dg/image/upload/f_auto,q_auto:eco,c_limit,w_1280/v1796328341/ChartersUnion-faculty-alreday-placed-students_zmg57n.avif";

const mobileHeroBase = "https://res.cloudinary.com/ducgcl4dg/image/upload";
const mobileHeroAsset =
  "v1796328340/chartersUnion-mantor-placed-students-m_gi3fs4.avif";

// Native uploaded asset is 515x698 AVIF (39,801 bytes).
// Avoid f_auto / re-encoding at 515px+, which inflates it to ~79 KB JXL / ~81 KB WebP
// (or ~60 KB re-encoded AVIF) with no resolution gain.
export const mobileHeroImage = `${mobileHeroBase}/${mobileHeroAsset}`;
const mobileHero412 = `${mobileHeroBase}/q_auto:eco,c_limit,w_412/${mobileHeroAsset}`;
export const mobileHeroSrcSet = `${mobileHero412} 412w, ${mobileHeroImage} 515w`;
export const mobileHeroSizes = "100vw";
