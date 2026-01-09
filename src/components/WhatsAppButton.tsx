import React from 'react';
import whatsappIcon from 'figma:asset/eff9788581df669daa798e3867730c579dc98398.png';

export function WhatsAppButton() {
  const handleWhatsAppClick = () => {
    // Replace with Travel Karmaa's WhatsApp number
    const phoneNumber = '919876543210'; // Update with actual number
    const message = 'Hello, I would like to inquire about your car rental services.';
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <button
      onClick={handleWhatsAppClick}
      className="fixed bottom-6 right-6 z-50 bg-transparent rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 group"
      aria-label="Chat on WhatsApp"
    >
      <img src={whatsappIcon} alt="WhatsApp" className="size-14" />
      <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-gray-900 text-white px-3 py-1.5 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        Chat with us
      </span>
    </button>
  );
}