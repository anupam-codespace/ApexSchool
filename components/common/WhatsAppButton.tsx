"use client";

import { SCHOOL_CONFIG } from "@/config/school";

export default function WhatsAppButton() {
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(
      `Hello, I am interested in admission enquiries at ${SCHOOL_CONFIG.name} (${SCHOOL_CONFIG.address.short}) for the ${SCHOOL_CONFIG.academicSession} session.`
    );
    const whatsappNumber = SCHOOL_CONFIG.contact.whatsapp.replace(/\D/g, "");
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank", "noopener,noreferrer");
  };

  return (
    <button
      onClick={handleWhatsAppClick}
      className="fixed bottom-6 left-6 h-14 w-14 bg-[#25D366] hover:bg-[#1EBE5D] text-white rounded-full shadow-lg z-40 flex items-center justify-center hover:scale-110 transition-transform"
      aria-label="Chat with us on WhatsApp"
      title="Chat on WhatsApp"
    >
      <svg
        viewBox="0 0 32 32"
        className="h-8 w-8 fill-current"
        aria-hidden="true"
      >
        <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.356.616 4.656 1.787 6.685L2.667 29.333l6.819-1.787A13.27 13.27 0 0 0 16.004 29.333C23.367 29.333 29.333 23.36 29.333 16S23.367 2.667 16.004 2.667zm0 24.222a11.01 11.01 0 0 1-5.616-1.539l-.403-.239-4.048 1.061 1.081-3.947-.263-.417A10.97 10.97 0 0 1 5.056 16c0-6.037 4.912-10.949 10.948-10.949 6.037 0 10.949 4.912 10.949 10.949 0 6.037-4.912 10.889-10.949 10.889zm6.005-8.199c-.329-.165-1.947-.96-2.249-1.07-.302-.11-.522-.165-.742.165-.22.329-.851 1.07-1.044 1.289-.192.22-.384.247-.713.082-.329-.165-1.39-.512-2.648-1.634-.979-.873-1.64-1.951-1.832-2.28-.192-.329-.02-.507.144-.671.148-.148.329-.384.494-.576.165-.192.22-.329.329-.549.11-.22.055-.412-.027-.576-.082-.165-.742-1.787-1.016-2.445-.268-.642-.54-.555-.742-.566-.192-.01-.412-.012-.632-.012s-.576.082-.878.412c-.302.329-1.153 1.126-1.153 2.746s1.18 3.185 1.345 3.404c.165.22 2.323 3.547 5.627 4.974.786.34 1.4.542 1.878.694.789.251 1.507.215 2.075.13.633-.095 1.947-.796 2.221-1.564.274-.769.274-1.428.192-1.565-.082-.137-.302-.22-.631-.384z" />
      </svg>
    </button>
  );
}
