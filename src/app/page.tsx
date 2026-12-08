import { Hero } from "@/components/hero";
import { SmileStudio } from "@/components/smile-studio";
import { ContactBand, Doctors, Faq, International, Journey, Tech, Treatments } from "@/components/home";

export default function Home() {
  return (
    <>
      <Hero />
      <Treatments />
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
