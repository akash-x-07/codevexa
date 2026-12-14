import Hero from "../../components/hero/Hero";
import Scroler from "../../components/scroll/Scroler";
import Content from "../../components/services/Content";
import Templates from "../../components/demo/Demo";
import About from "../about/About";
import Process from "../../components/process/Process";
import WhyUs from "../../components/whyus/WhyUs";
import FAQ from "../../components/faq/FAQ";
import Contact from "../../components/contact/Contact";

const Home = () => {
  return (
    <>
      <div id="home">
        <Hero />
      </div>

      <Scroler />
      <Content />

      <div id="templates">
        <Templates />
      </div>

      <div id="about">
        <About />
      </div>

      <Process />
      <WhyUs />

      <div id="faq">
        <FAQ />
      </div>

      <div id="contact">
        <Contact />
      </div>
    </>
  );
};

export default Home;