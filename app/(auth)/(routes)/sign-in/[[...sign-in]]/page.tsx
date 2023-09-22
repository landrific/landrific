import { SignIn } from "@clerk/nextjs";


import { LandingNavbar } from "@/components/landing-navbar";
import { Footer } from "@/components/footer";

export default function Page() {
  return (
    <div className="h-full bg-[#111827] overflow-auto ">
    <LandingNavbar />
    
    <center><SignIn /></center>

<Footer />
  </div>
  );
  
}




