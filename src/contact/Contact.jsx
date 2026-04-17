import ContactHero from "./ContactHero";
import ContactInfoForm from "./ContactInfoForm";
import GoogleMapSection from "./GoogleMapSection";
import Navbar from "../components/Navbar";
export default function Contact() {
  return (
    <>
      <Navbar />
      <ContactHero />
    <ContactInfoForm />
    <GoogleMapSection />
      {/* rest of contact page */}
    </>
  );
}