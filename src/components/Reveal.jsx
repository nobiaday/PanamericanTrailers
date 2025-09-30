import { useEffect, useRef } from "react";

function combineClassNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

function Reveal({ as: Component = "div", className, children, ...props }) {
  const elementRef = useRef(null);

  useEffect(() => {
    const node = elementRef.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.18,
        rootMargin: "-40px",
      }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  return (
    <Component
      ref={elementRef}
      className={combineClassNames("reveal", className)}
      {...props}
    >
      {children}
    </Component>
  );
}

export default Reveal;
