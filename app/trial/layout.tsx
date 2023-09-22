import Navbar from "@/components/navbar2";
import { Sidebar2 } from "@/components/sidebar2";
import { checkSubscription } from "@/lib/subscription";
import { getApiLimitCount, getUsageLimit } from "@/lib/api-limit";
import { register } from "@/lib/register_users";

import { LandingNavbar } from "@/components/landing-navbar";
import { LandingHero } from "@/components/landing-hero";
import { LandingContent } from "@/components/landing-content";
import { Footer } from "@/components/footer";
import { PricingTable } from "@/components/pricing-table";
import { Analytics } from '@vercel/analytics/react';

const DashboardLayout = async ({
  children,
}: {
  children: React.ReactNode
}) => {

  



 

  return ( 
    <div className="h-full relative">
      <Navbar />
<LandingNavbar />
      
<div className="hidden h-full md:flex md:w-72 md:flex-col md:fixed md:inset-y-0 z-80 bg-gray-900">
        <Sidebar2  />
      </div>
      <main className="md:pl-72 pb-10">
      
        
        {children}
        <Analytics />
      </main>
     
     
    </div>
    
   );
}
 
export default DashboardLayout;
