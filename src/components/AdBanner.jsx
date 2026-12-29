import React, { useEffect, useRef } from 'react';
import './AdBanner.css';

const AdBanner = () => {
  const pushedRef = useRef(false);

  useEffect(() => {
    if (pushedRef.current) return;
    pushedRef.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // AdSense script may be blocked or unavailable in local dev
    }
  }, []);

  return (
    <div className="ad-banner-wrapper">
      <div className="ad-banner-container">
        {/* sidebar 1 */}
        <ins
          className="adsbygoogle"
          style={{ display: 'block' }}
          data-ad-client="ca-pub-9740957939278030"
          data-ad-slot="8857597284"
          data-ad-format="auto"
          data-full-width-responsive="true"
        ></ins>
      </div>
    </div>
  );
};

export default AdBanner;
