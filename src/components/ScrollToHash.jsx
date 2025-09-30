import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function ScrollToHash() {
  const location = useLocation();

  useEffect(() => {
    const scrollToTarget = () => {
      if (location.hash) {
        const target = document.querySelector(location.hash);
        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
        }
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };

    const timeout = window.setTimeout(scrollToTarget, 80);

    return () => window.clearTimeout(timeout);
  }, [location.pathname, location.hash]);

  return null;
}

export default ScrollToHash;
