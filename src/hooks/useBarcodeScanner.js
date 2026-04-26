import { useEffect, useRef } from "react";

export const useBarcodeScanner = (onScan, timeout = 120) => {
  const bufferRef = useRef("");
  const timerRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Enter" && bufferRef.current.length >= 4) {
        onScan(bufferRef.current);
        bufferRef.current = "";
        return;
      }

      if (event.key.length === 1) {
        bufferRef.current += event.key;
        clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => {
          bufferRef.current = "";
        }, timeout);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      clearTimeout(timerRef.current);
    };
  }, [onScan, timeout]);
};
