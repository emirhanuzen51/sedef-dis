import { Hero } from "@/components/hero";
import { BeforeAfter } from "@/components/before-after";
import { SmileStudio } from "@/components/smile-studio";
import { ContactBand, Doctors, Faq, International, Journey, Tech, Treatments } from "@/components/home";

export default function Home() {
  return (
    <>
      <Hero />
      <Treatments />
      <BeforeAfter />
      <SmileStudio />
      <Journey />
      <Tech />
      <International />
      <Doctors />
      <Faq />
      <ContactBand />
    </>
  );
}
