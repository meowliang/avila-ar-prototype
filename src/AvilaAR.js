import React, { useEffect } from 'react';

function AvilaAR() {
  useEffect(() => {
    // Ensure A-Frame is loaded
    if (typeof AFRAME === 'undefined') {
      console.error('A-Frame not loaded');
      return;
    }
    
    console.log('A-Frame and AR.js loaded successfully');
  }, []);

  return (
    <div style={{ width: '100vw', height: '100vh', margin: 0, overflow: 'hidden' }}>
      <a-scene 
        embedded 
        arjs="sourceType: webcam; debugUIEnabled: false;"
        renderer="logarithmicDepthBuffer: true;"
        vr-mode-ui="enabled: false"
      >
        {/* Add a camera */}
        <a-entity camera></a-entity>
        
        {/* Marker for Avila Adobe */}
        <a-marker 
          type="pattern" 
          url={process.env.PUBLIC_URL + '/data/pattern-avila.patt'}
        >
          <a-plane 
            position="0 0.5 0"
            rotation="-90 0 0"
            width="2"
            height="2"
            src={process.env.PUBLIC_URL + '/avila-historical.jpg'}
            transparent="true"
            opacity="0.8"
          >
          </a-plane>
        </a-marker>
      </a-scene>
    </div>
  );
}

export default AvilaAR;