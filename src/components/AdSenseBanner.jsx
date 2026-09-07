import { useEffect, useRef } from "react";

export function AdSenseBanner({
  slot,
  client = "ca-pub-5755024838228586",
  format = "auto",
  responsive = true,
  className = "",
  style = {},
}) {
  const adRef = useRef(null);

  useEffect(() => {
    try {
      if (typeof window !== "undefined" && adRef.current) {
        if (!adRef.current.getAttribute("data-adsbygoogle-status")) {
          (window.adsbygoogle = window.adsbygoogle || []).push({});
        }
      }
    } catch (err) {
      console.warn("AdSense notice:", err);
    }
  }, []);

  return (
    <div
      className={`adsense-wrapper ${className}`}
      style={{
        margin: "24px auto",
        textAlign: "center",
        maxWidth: "100%",
        overflow: "hidden",
        minHeight: slot ? "90px" : "auto",
      }}
    >
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{ display: "block", ...style }}
        data-ad-client={client}
        {...(slot ? { "data-ad-slot": slot } : {})}
        data-ad-format={format}
        data-full-width-responsive={responsive ? "true" : "false"}
      />
    </div>
  );
}

export default AdSenseBanner;
