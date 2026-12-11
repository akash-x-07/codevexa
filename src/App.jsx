import About from "./components/about/About";
import Contact from "./components/contact/Contact";
import Content from "./components/content/Content";
import FAQ from "./components/faq/FAQ";
import Footer from "./components/footer/Footer";
import Hero from "./components/hero/Hero";
import Navbar from "./components/navbar/Navbar";
import Process from "./components/process/Process";
import Scroler from "./components/scroll/Scroler";
import Templates from "./components/template/Templates";
import WhyUs from "./components/whyus/WhyUs";

const App = () => {
  return(
    <div>
      <Navbar />
      <Hero />
      <Scroler />
      <Content />
      <Templates />
      <About />
      <Process />
      <WhyUs />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
}
export default App