import { SiteEffects } from "@/components/effects/SiteEffects";
import { BeforeAfter } from "@/components/sections/BeforeAfter/BeforeAfter";
import { Ceramic } from "@/components/sections/Ceramic/Ceramic";
import { Coverage } from "@/components/sections/Coverage/Coverage";
import { FinalCta } from "@/components/sections/FinalCta/FinalCta";
import { Gallery } from "@/components/sections/Gallery/Gallery";
import { Hero } from "@/components/sections/Hero/Hero";
import { Process } from "@/components/sections/Process/Process";
import { Services } from "@/components/sections/Services/Services";
import { Testimonials } from "@/components/sections/Testimonials/Testimonials";
import { Why } from "@/components/sections/Why/Why";
import { Footer } from "@/components/ui/Footer/Footer";
import { Navbar } from "@/components/ui/Navbar/Navbar";

const Home = (): React.ReactNode => {
  return (
    <>
      <SiteEffects />
      <Navbar />
      <Hero />
      <Why />
      <Services />
      <Ceramic />
      <BeforeAfter />
      <Process />
      <Gallery />
      <Testimonials />
      <Coverage />
      <FinalCta />
      <Footer />
    </>
  );
};

export default Home;
