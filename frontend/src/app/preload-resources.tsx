import ReactDOM from "react-dom";
import { desktopHeroImage, desktopHeroMedia, mobileHeroImage } from "@/components/home/hero-images";

export function PreloadResources() {
  ReactDOM.preload(mobileHeroImage, {
    as: "image",
    fetchPriority: "high",
    media: `not all and ${desktopHeroMedia}`,
  });
  ReactDOM.preload(desktopHeroImage, {
    as: "image",
    fetchPriority: "high",
    media: desktopHeroMedia,
  });

  return null;
}
