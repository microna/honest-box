import React from "react";
import footerBg from "./assets/footer-bg.png";
import footerLogo from "./assets/footer-logo.png";
import mailIcon from "./assets/mail.svg";
import phoneIcon from "./assets/phone.svg";
import websiteIcon from "./assets/website.svg";

const Footer = () => {
  return (
    <footer className="relative w-full overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${footerBg})`,
        }}
      />

      {/* Content */}
      <div className="relative z-10 w-full h-[649px] flex items-end justify-between px-4 sm:px-8 md:px-12 lg:px-[161px] pt-[60px] sm:pt-[80px] lg:pt-[100px] pb-[30px] sm:pb-[35px] lg:pb-[40px]">
        {/* Left Section */}
        <div className="flex flex-col gap-[16px] items-start">
          {/* Logo */}
          <div className="w-[212px] h-[73px] relative">
            <img
              src={footerLogo}
              alt="Lucidica Logo"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

          {/* Copyright */}
          <div className="flex gap-[16px] items-end">
            <p className="text-white text-[16px] font-normal leading-normal whitespace-pre font-['Open_Sans',sans-serif]">
              © Copyright Lucidica Ltd
            </p>
          </div>

          {/* Company Info */}
          <div className="flex gap-[16px] items-end">
            <p className="text-white text-[16px] font-normal leading-normal w-[437px] font-['Open_Sans',sans-serif]">
              Lucidica Limited is registered in England and Wales number
              05549514. Registered office: Unit 219, 37 Cremer Street, Hoxton,
              E2 8HD. VAT number 868 8164 67
            </p>
          </div>
        </div>

        {/* Right Section - Icons */}
        <div className="flex gap-[16px] items-center">
          {/* Website Icon */}
          <a
            href="https://lucidica.co.uk"
            target="_blank"
            rel="noopener noreferrer"
            className="w-[24px] h-[24px] hover:opacity-80 transition-opacity cursor-pointer"
          >
            <img src={websiteIcon} alt="Website" className="w-full h-full" />
          </a>

          {/* Phone Icon */}
          <a
            href="tel:+442033978444"
            className="w-[24px] h-[24px] hover:opacity-80 transition-opacity cursor-pointer"
          >
            <img src={phoneIcon} alt="Phone" className="w-full h-full" />
          </a>

          {/* Mail Icon */}
          <a
            href="mailto:contact@lucidica.co.uk"
            className="w-[24px] h-[24px] hover:opacity-80 transition-opacity cursor-pointer"
          >
            <img src={mailIcon} alt="Email" className="w-full h-full" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
