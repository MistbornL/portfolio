import { useEffect, useState } from "react";

import { BallCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { technologies } from "../constants";

// Phones only allow a few 3D (WebGL) canvases at once. One 3D ball per
// technology plus the hero and contact scenes goes over that limit, and the
// browser then shows a broken-image icon in the oldest canvases. On small
// screens we show the plain icons instead.
const SMALL_SCREEN_QUERY = "(max-width: 768px)";

const useIsSmallScreen = () => {
  const [isSmall, setIsSmall] = useState<boolean>(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia(SMALL_SCREEN_QUERY).matches
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia(SMALL_SCREEN_QUERY);
    const handleChange = (event: MediaQueryListEvent) =>
      setIsSmall(event.matches);

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  return isSmall;
};

const Tech = () => {
  const isSmallScreen = useIsSmallScreen();

  return (
    <div className="flex flex-row flex-wrap justify-center gap-10">
      {technologies.map((technology) => (
        <div className="w-28 h-28" key={technology.name}>
          {isSmallScreen ? (
            <div className="w-full h-full rounded-full bg-[#fff8eb] flex justify-center items-center shadow-card">
              <img
                src={technology.icon}
                alt={technology.name}
                loading="lazy"
                className="w-1/2 h-1/2 object-contain"
              />
            </div>
          ) : (
            <BallCanvas icon={technology.icon} />
          )}
        </div>
      ))}
    </div>
  );
};

export default SectionWrapper(Tech, "");
