import Navbar from "@/components/navbar";
import { Sidebar } from "@/components/sidebar";
import { checkSubscription } from "@/lib/subscription";
import { getApiLimitCount, getUsageLimit } from "@/lib/api-limit";
import { register } from "@/lib/register_users";

import { Analytics } from '@vercel/analytics/react';



const DashboardLayout = async ({
  children,
}: {
  children: React.ReactNode
}) => {

  


  const apiLimitCount = await getApiLimitCount();
  const usageLimit = await getUsageLimit();
  const isPro = await checkSubscription();

 

  return ( 
    <div className="h-full relative">

      
<div className="hidden h-full md:flex md:w-72 md:flex-col md:fixed md:inset-y-0 z-80 bg-gray-900">
        <Sidebar isPro={isPro} apiLimitCount={apiLimitCount} />
      </div>
      <main className="md:pl-72 pb-10">
      
        <Navbar />
        {children}
        <Analytics />
      </main>
     

    </div>
    
   );
}
 
export default DashboardLayout;
