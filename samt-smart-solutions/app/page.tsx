import Hero from "@/components/sections/Hero";
import Trust from "@/components/sections/Trust";
import FeaturedSolutions from "@/components/sections/FeaturedSolutions";
import WhySamt from "@/components/sections/WhySamt";
import ManufacturingProcess from "@/components/sections/ManufacturingProcess";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import Industries from "@/components/sections/Industries";
import ManufacturingVideo from "@/components/sections/ManufacturingVideo";
import FinalCta from "@/components/sections/FinalCta";
import Contact from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Trust />
      <FeaturedSolutions />
      <WhySamt />
      <ManufacturingProcess />
      <FeaturedProjects />
      <Industries />
      <ManufacturingVideo />
      <FinalCta />
      <Contact />
    </>
  );
}
