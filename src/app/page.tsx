import AboutSection from "@/sections/about";
import ContactSection from "@/sections/contact";
import Footer from "@/sections/footer";
import HeroSection from "@/sections/hero";
import FeaturedProperties from "@/sections/properties";
import TestimonialsSection from "@/sections/testimonial";
import WhyChooseUs from "@/sections/whychooseus";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <HeroSection/>
      <AboutSection/>
      <FeaturedProperties/>
      <WhyChooseUs/>
      <TestimonialsSection/>
      <ContactSection/>
      <Footer/>
    </>
  );
}
