"use client";

import TypewriterComponent from "typewriter-effect";
import Link from "next/link";
import { useAuth } from "@clerk/nextjs";

import { Button } from "@/components/ui/button";
import React, { useEffect } from 'react';


export const LandingHero = () => {
  const { isSignedIn } = useAuth();

 

  return (
    <div className="text-white font-bold py-36 text-center space-y-5">
      <div className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl space-y-5 font-extrabold">
        <h1>The Best AI Tool for</h1>
        <center><a href="https://www.producthunt.com/posts/landrific-ai?utm_source=badge-featured&utm_medium=badge&utm_souce=badge-landrific&#0045;ai" target="_blank"><img src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=412703&theme=light" alt="Landrific&#0032;Ai - Redefining&#0032;Creativity&#0032;with&#0032;AI&#0032;Magic&#0033;&#0032;🚀 | Product Hunt" style={{width: '250px', height: '54px'}}  /></a></center>
        <div className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
          <TypewriterComponent
            options={{
              strings: [
                "Chatbot.",
                "Photo Generation.",
                "Video/Audio Generation.",
                "Coding Assistant."
              ],
              autoStart: true,
              loop: true,
            }}
          />
        </div>
      </div>
      <div className="text-sm md:text-xl font-light text-zinc-400">
        Create content using AI 10x faster.
      </div>
      <div>
        <Link href={isSignedIn ? "/dashboard" : "/trial"}>
          <Button variant="premium" className="md:text-lg p-4 md:p-6 rounded-full font-semibold">
            Try It Now!
          </Button>
        </Link>
      </div>
      <div className="text-zinc-400 text-xs md:text-sm font-normal">
        No Sign Up or Credit Card required.
      </div>
    </div>
  );
  
};



