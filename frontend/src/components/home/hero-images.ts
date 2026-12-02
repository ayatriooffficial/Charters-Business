export const desktopHeroMedia = "(min-width: 768px)";

export const desktopHeroImage =
  "https://res.cloudinary.com/ducgcl4dg/image/upload/f_auto,q_auto:eco,c_limit,w_1280/v1785502371/ChartersUnion-faculty-alreday-placed-students_l6oqu2.avif";
export const mobileHeroImage =
  "https://res.cloudinary.com/ducgcl4dg/image/upload/f_auto,q_auto:eco,c_limit,w_800/v1785503187/chartersUnion-mantor-placed-students-m_n49fnw.avif";

export const mobileHeroSrcSet = [480, 640, 800]
  .map((width) => `${mobileHeroImage.replace("c_limit,w_800/", `c_limit,w_${width}/`)} ${width}w`)
  .join(", ");
