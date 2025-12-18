import { useState } from "react";
import emailjs from "@emailjs/browser";
import formBackground from "./assets/form-backgroundnew.png";



const EMAILJS_SERVICE_ID = "service_7sriq5n"; // TODO: Replace with your Service ID
const EMAILJS_TEMPLATE_ID = "template_zbfgowq"; // TODO: Replace with your Template ID
const EMAILJS_PUBLIC_KEY = "6zcEZnf2V90d1RN-j"; // TODO: Replace with your Public Key

// ============================================

function Form() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    item: "",
    amount: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
    // Clear error for this field when user starts typing
    if (errors[id]) {
      setErrors((prev) => ({
        ...prev,
        [id]: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    // Item validation
    if (!formData.item.trim()) {
      newErrors.item = "Item is required";
    }

    // Amount validation
    if (!formData.amount) {
      newErrors.amount = "Amount is required";
    } else if (parseFloat(formData.amount) <= 0) {
      newErrors.amount = "Amount must be greater than 0";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name: formData.name,
          email: formData.email,
          item: formData.item,
          amount: formData.amount,
        },
        EMAILJS_PUBLIC_KEY
      );

      console.log("Form submitted:", formData);
      setSubmitSuccess(true);

      // Reset form
      setFormData({
        name: "",
        email: "",
        item: "",
        amount: "",
      });

      // Hide success message after 3 seconds
      setTimeout(() => {
        setSubmitSuccess(false);
      }, 3000);
    } catch (error) {
      console.error("Submission error:", error);
      setErrors({ submit: "Failed to submit. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      className="contact relative min-h-screen overflow-hidden"
      id="contact"
      style={{
        backgroundImage: `url(${formBackground})`,
      }}
    >
      {/* Background Image - Organic Blob */}
      <div className="absolute inset-0 flex items-center justify-center p-4 md:p-8">
        <div className=" w-full max-w-[1220px] h-full max-h-[960px] bg-contain bg-center bg-no-repeat" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-12 sm:py-16 md:py-20 flex items-center justify-center min-h-screen">
        <div className="w-full max-w-[415px] md:max-w-[520px] lg:max-w-[600px]">
          <h2 className="text-white text-[24px] sm:text-[28px] md:text-[32px] leading-[1.3] text-center mb-8 md:mb-10 font-medium">
            Please fill out the form below to donate to the Honesty Basket
          </h2>

          {submitSuccess && (
            <div className="bg-white text-[#0058e6] p-4 rounded-full mb-6 text-center font-semibold shadow-lg animate-bounce">
              ✅ Thank you for your donation! Your submission was successful.
            </div>
          )}

          <form onSubmit={handleSubmit} className="w-full flex flex-col gap-6">
            {/* Name Input */}
            <div>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                className={`w-full h-[52px] px-4 bg-transparent border ${
                  errors.name ? "border-red-500" : "border-white"
                } rounded-full text-white placeholder-white font-semibold text-[16px] focus:outline-none focus:ring-2 focus:ring-white/50`}
              />
              {errors.name && (
                <p className="text-white mt-2 text-sm ml-4">{errors.name}</p>
              )}
            </div>

            {/* Email Input */}
            <div>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className={`w-full h-[52px] px-4 bg-transparent border ${
                  errors.email ? "border-red-500" : "border-white"
                } rounded-full text-white placeholder-white font-semibold text-[16px] focus:outline-none focus:ring-2 focus:ring-white/50`}
              />
              {errors.email && (
                <p className="text-white mt-2 text-sm ml-4">{errors.email}</p>
              )}
            </div>

            {/* Item Input */}
            <div>
              <input
                type="text"
                id="item"
                value={formData.item}
                onChange={handleChange}
                placeholder="Item that you picked up"
                className={`w-full h-[52px] px-4 bg-transparent border ${
                  errors.item ? "border-red-500" : "border-white"
                } rounded-full text-white placeholder-white font-semibold text-[16px] focus:outline-none focus:ring-2 focus:ring-white/50`}
              />
              {errors.item && (
                <p className="text-white mt-2 text-sm ml-4">{errors.item}</p>
              )}
            </div>

            {/* Amount Input */}
            <div>
              <input
                type="number"
                id="amount"
                value={formData.amount}
                onChange={handleChange}
                placeholder="Amount of VP to donate"
                min="1"
                step="1"
                className={`w-full h-[52px] px-4 bg-transparent border ${
                  errors.amount ? "border-red-500" : "border-white"
                } rounded-full text-white placeholder-white font-semibold text-[16px] focus:outline-none focus:ring-2 focus:ring-white/50`}
              />
              {errors.amount && (
                <p className="text-white mt-2 text-sm ml-4">{errors.amount}</p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full h-[52px] bg-white text-[#0058e6] font-semibold text-[16px] rounded-full shadow-[0px_1px_2px_0px_rgba(0,0,0,0.3),0px_1px_3px_1px_rgba(0,0,0,0.15)] hover:bg-gray-50 transition-all duration-300 hover:scale-105 ${
                isSubmitting
                  ? "opacity-50 cursor-not-allowed"
                  : "cursor-pointer"
              }`}
            >
              {isSubmitting ? "Submitting..." : "Submit"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Form;
