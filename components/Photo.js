"use client";
import { useEffect, useRef, useState } from "react";
import { IMG_DIR } from "@/lib/config";

function placeholder(name) {
  const s =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3b1d10"/><stop offset="1" stop-color="#7a4426"/></linearGradient></defs><rect width="800" height="800" fill="url(#g)"/><rect x="40" y="40" width="720" height="720" fill="none" stroke="#d4a86a" stroke-opacity=".5"/><text x="400" y="380" fill="#f0d3a0" font-family="Georgia,serif" font-size="46" text-anchor="middle">Photo placeholder</text><text x="400" y="440" fill="#d4a86a" font-family="Arial,sans-serif" font-size="30" text-anchor="middle">' +
    name +
    "</text></svg>";
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(s);
}

/** Shows /public/images/<name>.jpg, falls back to a placeholder if it is missing. */
export default function Photo({ name, alt, className, lazy }) {
  const file = name + ".jpeg";
  const ref = useRef(null);
  const [failed, setFailed] = useState(!IMG_DIR);

  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) setFailed(true);
  }, []);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref}
      className={className}
      alt={alt}
      loading={lazy ? "lazy" : undefined}
      src={failed ? placeholder(file) : IMG_DIR + file}
      onError={() => setFailed(true)}
    />
  );
}
