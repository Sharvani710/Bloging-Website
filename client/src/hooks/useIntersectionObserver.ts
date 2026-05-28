import { useEffect, useState } from "react";

export function useIntersectionObserver<T extends Element>(options?: IntersectionObserverInit) {
  const [node, setNode] = useState<T | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), options);
    observer.observe(node);
    return () => observer.disconnect();
  }, [node, options]);

  return { setNode, isVisible };
}