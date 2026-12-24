
import "./Home.css";

import About from "../../HomeComp/About/About";
import Hero from "../../HomeComp/Hero/Hero";
import PracticeAreas from "../../HomeComp/PracticeAreas/PracticeAreas";
import WhyChooseUs from "../../HomeComp/WhyChooseUs/WhyChooseUs";
import OurReach from "../../HomeComp/OurReach/OurReach";
import OurCommitment from "../../HomeComp/OurCommitment/OurCommitment";
import AwardsRecognition from "../../HomeComp/AwardsRecognition/AwardsRecognition";
import ContactCTA from "../../HomeComp/ContactCTA/ContactCTA";





export default function Home() {
  return (
    <main className="hol-home">
      <Hero/>
      
      <About/>
      {/* <PracticeAreas/> */}
      <WhyChooseUs/>
      <OurReach/>
      <OurCommitment/>
      <AwardsRecognition/>
      <ContactCTA/>

    </main>
  );
}
