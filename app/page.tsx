import About from "@/component/About";
import Contact from "@/component/Contact";
import Footer from "@/component/Footer";
import Hero from "@/component/Hero";
import Navbar from "@/component/Navbar";
import Properties from "@/component/Properties";
import Services from "@/component/Services";
import Testimonials from "@/component/Testimonials";
import WhatsAppChat from "@/component/Whatsapp";

export default function Home() {
  return (
     <main>
      <Navbar />
      <Hero />
      <Properties />
      <Services />
      <About />
      {/* <Testimonials /> */}
      <Contact />
      <WhatsAppChat />
      <Footer />
    </main>
  );
}
