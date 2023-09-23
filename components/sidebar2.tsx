"use client";

import Link from "next/link";
import Image from "next/image";
import { Montserrat } from 'next/font/google'
import { Code, ImageIcon, LayoutDashboard, MessageSquare, Music, Settings, VideoIcon } from "lucide-react";
import { usePathname } from "next/navigation";
import { useAuth } from "@clerk/nextjs";
import { cn } from "@/lib/utils";
import { FreeCounter2 } from "@/components/free-counter";

const poppins = Montserrat ({ weight: '600', subsets: ['latin'] });
import "../app/style.css"


export const Sidebar2 = ({
  
  
}: {
 
  
}) => {

  const { isSignedIn } = useAuth();

  const routes = [
    

    {
      label: 'Ask Ai Chatbot',
      icon: MessageSquare,
      href: isSignedIn ? '/conversation' : '',
      color: 'text-violet-500',
      display: '',
    },
    {
      label: 'Image Generation 🔒',
      icon: ImageIcon,
      color: 'text-pink-700',
      href: isSignedIn ? '/image' : '/sign-up',
      display: '',
    },
    {
      label: 'Video Generation 🔒',
      icon: VideoIcon,
      color: 'text-orange-700',
      href: isSignedIn ? '/video' : '/sign-up',
      display: '',
    },
    {
      label: 'Music Generation 🔒',
      icon: Music,
      color: 'text-emerald-500',
      href: isSignedIn ? '/music' : '/sign-up',
      display: '',
    },
    {
      label: 'Code Generation 🔒',
      icon: Code,
      color: 'text-green-700',
      href: isSignedIn ? '/code' : '/sign-up',
      display: '',
    },
  ];

  const pathname = usePathname();
  const bott = { paddingBottom: '12rem' };
 

  return (
    <div style={bott} className="space-y-4 py-4 flex flex-col h-full bg-[#111827] text-white">
      <div className="px-3 py-2 flex-1">
      <Link href="/" className="flex items-center pl-3 mb-14">
          <div className="relative h-8 w-8 mr-4">
            <Image fill alt="Logo" src="/logo.png" />
          </div>
          <h1 className={cn("text-2xl font-bold", poppins.className)}>
            Landrific Ai
          </h1>
        </Link>
        <div className="space-y-1">
          {routes.map((route) => (
            <Link  href={route.href}
              key={route.href} 
              
              className={cn(
                "text-sm group flex p-3 w-full justify-start font-medium cursor-pointer hover:text-white hover:bg-white/10 rounded-lg transition",
                pathname === route.href ? "text-white bg-white/10" : "text-zinc-400"
              )}
            >
              <div className="flex items-center flex-1">
                <route.icon className={cn("h-5 w-5 mr-3", route.color)} />
                {route.label}
              </div>
            </Link>
          ))}
        </div>
      </div>

    </div>
  );
};
