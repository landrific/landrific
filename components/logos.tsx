import React from 'react';
import Swiper from 'swiper';
import './swiper/css/swiper.min.css';


export const Logos = () => {
  const trustedLogos = [
    'https://www.merchantmaverick.com/wp-content/uploads/2014/02/Stripe-wordmark-blurple-large.png',
    'https://pbs.twimg.com/profile_images/1618575477781807105/iDuRlqTe_400x400.jpg',
    '/logo.png',
    // Add more logo URLs as needed
  ];
  const logoStyle: React.CSSProperties = {
    width: '60px',
    height: '60px',
    margin: '10px',
    borderRadius: '50%',
    border: '2px solid #333',
    boxShadow: '0 0 5px rgba(0, 0, 0, 0.3)',
  };
  
  return (
    <div className="trusted-logos-container">
      <h3 className="text-center text-4xl text-white font-extrabold mb-10">Featured By</h3>
     
     <div className="trusted-logos" style={{ display: 'flex', justifyContent: 'center' }}>
        
      {trustedLogos.map((logoUrl, index) => (
        <img
          key={index}
          src={logoUrl}
          style={logoStyle}
          alt={`Trusted logo ${index + 1}`}
          className="trusted-logo"
        />
      ))}
    
    </div>
  </div>

  );
};




