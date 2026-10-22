import Banner from "../components/home/Banner";
import Hero from "../components/home/Hero";
import Features from "../components/home/Features";
import Testimonial from "../components/home/Testimonial";
import Pricing from "../components/home/Pricing";
import CallToAction from "../components/home/CallToAction";
import Footer from "../components/home/Footer";

export default function Home() {
  return (
    <div>
      <Banner />
      <Hero />
      <Features />
      <Testimonial />
      <Pricing />
      <CallToAction />
      <Footer />
    </div>
  );
}
