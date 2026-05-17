import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Packages from "./components/Packages";
import Menus from "./components/Menus";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import EnquireForm from "./components/EnquireForm";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Packages />
        <Menus />
        <Testimonials />
        <FAQ />
        <EnquireForm />
      </main>
      <Footer />
    </>
  );
}
