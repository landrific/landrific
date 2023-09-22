import { LandingNavbar } from "@/components/landing-navbar";
import { LandingHero } from "@/components/landing-hero";
import { LandingContent } from "@/components/landing-content";
import { Footer } from "@/components/footer";
import { PricingTable } from "@/components/pricing-table";
import { ContactUs } from "@/components/contact";
import { Hotjar_code } from "@/components/hotjar";


const LandingPage = () => {
 

  return ( 
    <div className="h-full bg-[#111827] overflow-auto ">
      
      <LandingNavbar />
      <LandingHero />
      <PricingTable />
      <LandingContent />
      <ContactUs />
      <Footer />
      <Hotjar_code />
    </div>
   );
}
 
export default LandingPage;
