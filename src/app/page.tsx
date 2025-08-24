import CallToAction from "./components/CallToAction";
import Features from "./components/Features";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWork";
import Navbar from "./components/Navbar";
import Testimonials from "./components/Testimonial";


export default function Home() {
  return (
    <div className="font-sans">
   
      <Hero/>
      <Features/>
      <HowItWorks/>
      <CallToAction/>
      <Testimonials/>
 
  
    </div>
  );
}
