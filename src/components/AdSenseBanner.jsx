import { useEffect, useRef, useState } from "react";

export function AdSenseBanner({
  slot,
  client = "ca-pub-5755024838228586",
  format = "auto",
  responsive = true,
  className = "",
  style = {},
}) {
  const adRef = useRef(null);
  const [isUnfilled, setIsUnfilled] = useState(false);

  useEffect(() => {
    // Only attempt ad push if a valid slot is provided
    if (!slot) return;

    try {
      if (typeof window !== "undefined" && adRef.current) {
        if (!adRef.current.getAttribute("data-adsbygoogle-status")) {
          (window.adsbygoogle = window.adsbygoogle || []).push({});
        }

        // Monitor if Google marks the ad unit as unfilled so we collapse the blank space
        const observer = new MutationObserver((mutations) => {
          mutations.forEach((mutation) => {
            if (mutation.type === "attributes" && mutation.attributeName === "data-ad-status") {
              const status = adRef.current?.getAttribute("data-ad-status");
              if (status === "unfilled") {
                setIsUnfilled(true);
              }
            }
          });
        });

        observer.observe(adRef.current, { attributes: true });
        return () => observer.disconnect();
      }
    } catch (err) {
      console.warn("AdSense notice:", err);
    }
  }, [slot]);

  // If no ad slot is specified or the ad is unfilled, render nothing to eliminate dead space
  if (!slot || isUnfilled) {
    return null;
  }

  return (
    <div
      className={`adsense-wrapper ${className}`}
      style={{
        margin: "12px auto",
        textAlign: "center",
        maxWidth: "100%",
        overflow: "hidden",
      }}
    >
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{ display: "block", ...style }}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive={responsive ? "true" : "false"}
      />
    </div>
  );
}

export default AdSenseBanner;
