import { useEffect, useState } from "react";
import "./loader.css";

export default function Loader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const timer = setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = "unset";
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-9999 bg-background flex items-center justify-center">
      <div className="loader mr-1.5" />
      <p className="font-mono text-xs tracking-widest text-muted-foreground">
        LOADING EXPERIENCE
      </p>
    </div>
  );
}
