import { UserButton } from "@clerk/nextjs";

import { MobileSidebar } from "@/components/mobile-sidebar2";
import { getTRIALLimitCount } from "@/lib/register_users";
import { checkSubscription } from "@/lib/subscription";

const Navbar = async () => {
  const response = await fetch('https://api.ipify.org?format=json');
        const data = await response.json();
        const ip = data.ip;

  return ( 
    <div className="flex items-center p-4">
      <MobileSidebar   />
      <div className="flex w-full justify-end">
        <UserButton afterSignOutUrl="/" />
      </div>
    </div>
   );
}
 
export default Navbar;