import "./ScrollProgress.css";
import { useEffect, useState } from "react";

function ScrollProgress() {
  const [scroll, setScroll] = useState(0);

  useEffect(() => {
    const updateScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

      const scrollPosition =
        window.scrollY / totalHeight;

      setScroll(scrollPosition * 100);
    };

    window.addEventListener("scroll", updateScroll);

    return () =>
      window.removeEventListener("scroll", updateScroll);
  }, []);

  return (
    <div
      className="scroll-progress"
      style={{ width: `${scroll}%` }}
    ></div>
  );
}

export default ScrollProgress;