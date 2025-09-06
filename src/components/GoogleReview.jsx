
import React, { useEffect, useRef } from 'react';

const WIDGET_CLASS = 'elfsight-app-ecbce533c2dd424191d4292848fcce61';
let elfsightScriptLoaded = false;

const GoogleReviews = () => {
  const widgetRef = useRef(null);

  useEffect(() => {
    // Load Elfsight script only once globally
    if (!elfsightScriptLoaded) {
      const script = document.createElement('script');
      script.src = 'https://static.elfsight.com/platform/platform.js';
      script.defer = true;
      document.body.appendChild(script);
      elfsightScriptLoaded = true;
    } else {
      // If already loaded, try to re-initialize (Elfsight auto-detects new widgets)
      if (window.ELFSIGHT_APP) {
        window.ELFSIGHT_APP.init();
      }
    }
  }, []);

  return (
    <div className="google-reviews-section container google-reviews">
      <div className="intro">
        {/* <h3>Our Google Reviews</h3>
        <p>See what our valued customers have to say about their experiences with us</p> */}
      </div>

      <div className="elfsight-app-ecbce533-c2dd-4241-91d4-292848fcce61" data-elfsight-app-lazy></div>

    </div>
  );
};

export default GoogleReviews;
