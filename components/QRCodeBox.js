"use client";
import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { SITE_URL } from "@/lib/config";

export default function QRCodeBox() {
  const [src, setSrc] = useState("");

  useEffect(() => {
    QRCode.toDataURL(SITE_URL || location.href.split("#")[0], {
      width: 208,
      margin: 0,
      color: { dark: "#140a06", light: "#f7efe3" },
    })
      .then(setSrc)
      .catch(() => {});
  }, []);

  return (
    <div className="qr">
      <div id="qr">{/* eslint-disable-next-line @next/next/no-img-element */}{src && <img src={src} alt="QR code to open this website" />}</div>
      <p>Scan to open<br />on your phone</p>
    </div>
  );
}
