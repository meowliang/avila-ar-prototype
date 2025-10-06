// Load AR.js scripts dynamically
const script1 = document.createElement('script');
script1.src = 'https://raw.githack.com/AR-js-org/AR.js/master/three.js/build/ar-threex.js';
script1.async = true;
document.head.appendChild(script1);

// Export THREEx globally
export default function initAR() {
  return new Promise((resolve) => {
    script1.onload = () => {
      window.THREEx = window.THREEx || {};
      resolve();
    };
  });
}