

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Image from "next/image";
export const UserAvatar = () => {
  

  return (
    <Avatar className="h-8 w-8">
      <Image src="https://www.pngall.com/wp-content/uploads/5/User-Profile-PNG-High-Quality-Image.png" width={50} height={50} alt=""/>


    </Avatar>
  );
};
