"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import React, { useEffect, useState } from 'react';


const team = [
  {
    name: "Ismail El Kasmi",
    avatar: "IE",
    
    title: "CEO & Founder / Software Engineer",
    description: "Landrific is an incredible AI tool that excels in chat, photo, video, audio generation, and coding. It's a game-changer for productivity and creativity.",
  },
  {
    name: "Jihane Lahmar",
    avatar: "JL",
    title: "Co-Founder",
    description: "I'm proud of our AI tool's impact. It's versatile, innovative, and user-focused. The future looks promising as we continue to evolve and empower users with AI solutions.",
  },
  
  {
    name: "Radwan Atlaghe",
    avatar: "RA",
    title: "COO",
    description: "Landrific Ai Ai offers scalability in content creation, but we must ensure it aligns with our brand and audience for effective marketing.   ",
  },

  
];

export const LandingContent = () => {
 

  const avatar = {
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    backgroundColor: 'blue',
    alignitems: 'center', /* Center vertically */
  textalign: 'center', /* Center the alt text */
  };



  
  return (
    <div className="px-10 pb-20">
      <h2 className="text-center text-4xl text-white font-extrabold mb-10">Team</h2>
      <div  className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3  gap-4">
        {team.map((item) => (
          
          <Card  key={item.description} className="bg-[#192339] border-none text-white">
            <CardHeader>
              <CardTitle className="flex items-center gap-x-2">
              <div key={item.avatar} style={avatar}>
          
             
            <Image src={`/${item.avatar}.jpg`} alt={item.avatar} width={60}
      height={60} style={avatar} />
          
        </div>
                <div>
                  <p className="text-lg">{item.name}</p>
                  <p className="text-zinc-400 text-sm">{item.title}</p>
                </div>
              </CardTitle>
              <CardContent className="pt-4 px-0">
                {item.description}
              </CardContent>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  )
}