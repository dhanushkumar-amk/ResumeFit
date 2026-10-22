import Banner from "../components/home/Banner";
import Hero from "../components/home/Hero";
import Pricing from "../components/home/Pricing";
import Features from "../components/home/Features";
import Testimonial from "../components/home/Testimonial";
import CallToAction from "../components/home/CallToAction";
import Footer from "../components/home/Footer";

export default function Home() {
  return (
    <div>
      <Banner />
      <Hero />
      <Pricing />
      <Features />
      <Testimonial />
      <CallToAction />
      <Footer />
    </div>
  );
}
