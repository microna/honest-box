import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
// import heroMain from "./assets/heromain.png";
import logo from "./assets/logo.png";

gsap.registerPlugin(SplitText);

function Hero() {
  const titleRef = useRef(null);
  const contentRef = useRef(null);
  const buttonRef = useRef(null);
  const logoRef = useRef(null);

  const handleScrollToForm = () => {
    const formSection = document.getElementById("contact");
    if (formSection) {
      formSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  useEffect(() => {
    if (
      !titleRef.current ||
      !contentRef.current ||
      !buttonRef.current ||
      !logoRef.current
    )
      return;

    // Split text into characters
    const split = new SplitText(titleRef.current, { type: "chars" });

    // Set initial state
    gsap.set(logoRef.current, { opacity: 0, y: -30 });
    gsap.set(split.chars, { opacity: 0, y: 50 });
    gsap.set(contentRef.current, { opacity: 0, y: 30 });
    gsap.set(buttonRef.current, { opacity: 0, y: 30 });

    // Create timeline
    const tl = gsap.timeline({ delay: 0.2 });

    // Animate elements
    tl.to(logoRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power2.out",
    })
      .to(
        split.chars,
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.03,
          ease: "power2.out",
        },
        "-=0.4"
      )
      .to(
        contentRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
        },
        "-=0.4"
      )
      .to(
        buttonRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
        },
        "-=0.4"
      );

    // Cleanup
    return () => {
      split.revert();
      tl.kill();
    };
  }, []);

  return (
    <section className="hero" id="hero">
      {/* <div className="relative h-screen overflow-hidden"> */}
      {/* Logo */}
      <div
        ref={logoRef}
        className="absolute left-[20px] sm:left-[40px] lg:left-[60px] top-[20px] sm:top-[30px] lg:top-[40px] w-[140px] sm:w-[170px] lg:w-[196px] h-[43px] sm:h-[52px] lg:h-[61px] z-20"
      >
        <img src={logo} alt="Logo" className="w-full h-full object-contain" />
      </div>

      {/* Content Section */}
      <div
        // style="padding-top:20%"
        className="pt-[35%] absolute left-[20px] sm:left-[40px] lg:left-[60px] top-[80px] sm:top-[255px] lg:top-[111px] w-[calc(100%-40px)] sm:w-[calc(100%-80px)] md:w-[600px] lg:w-[554px] box-border flex flex-col gap-[12px] h-auto sm:h-[500px] lg:h-[652px] items-start justify-end px-0 py-[8px] z-10"
      >
        <div className="hero-content flex flex-col gap-[20px] sm:gap-[28px] lg:gap-[32px] items-start w-full">
          {/* Title */}
          <h1
            // ref={titleRef}
            className="text-[40px] sm:text-[56px] md:text-[68px] lg:text-[80px] leading-[1.2] text-[#14192e] max-w-full sm:max-w-[520px] md:max-w-[600px] lg:max-w-[476px]"
            style={{ fontFamily: "'Playball', cursive" }}
          >
            Welcome to the Honesty Basket
          </h1>

          {/* Description */}
          <div
            ref={contentRef}
            className="flex flex-col gap-[12px] items-start w-full"
          >
            <p className="text-[16px] sm:text-[18px] lg:text-[20px] leading-[28px] sm:leading-[32px] lg:leading-[36px] text-[#4f5362] font-normal w-full">
              Here you'll find natural local products: jams, honey, and other
              delicious treats made with love. Choose your favourites and pay
              with bonus points – it's simple and rewarding. Enjoy authentic
              flavours while supporting local producers together with us.
            </p>
          </div>

          {/* Button */}
          <button
            ref={buttonRef}
            onClick={handleScrollToForm}
            className="bg-[#0058e6] text-white font-semibold text-[14px] sm:text-[15px] lg:text-[16px] h-[48px] lg:h-[52px] px-[20px] lg:px-[24px] rounded-[100px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.3),0px_1px_3px_1px_rgba(0,0,0,0.15)] hover:bg-[#0047b8] transition-all duration-300 hover:scale-105 cursor-pointer flex items-center justify-center"
          >
            Go to Donation Form
          </button>
        </div>
      </div>

      {/* Background Image - Full Display */}

      {/* </div> */}
    </section>
  );
}

export default Hero;
