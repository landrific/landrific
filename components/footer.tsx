
import { FacebookIcon, TwitterIcon, LinkedinIcon, InstagramIcon } from "lucide-react";
import Image from "next/image"
import Link from "next/link"
import { cn } from "@/lib/utils";
import { Montserrat } from "next/font/google";
import React, { useState } from 'react';




const font = Montserrat({ weight: '600', subsets: ['latin'] });

export const Footer = () => {
  const textColor = { color: 'white'};
const facebook = process.env.FACEBOOK_URL;
const instagram = process.env.INSTAGRAM_URL;
const twitter = process.env.TWITTER_URL;
const linkedin = process.env.LINKEDIN_URL;
const currentYear = new Date().getFullYear();


	return (
		<>
			<div className="h-full bg-[#111827] overflow-auto h-1/2 w-full flex md:flex-row flex-col justify-around items-start p-20">
				<div className="p-5 ">
					<ul>
          <p className="text-gray-800 font-bold text-3xl pb-6">
							
					
          <Link href="/" className="flex items-center">
        <div className="relative h-8 w-8 mr-4">
          <Image fill alt="Logo" src="/logo.png" />
        </div>
        <h1 className={cn("text-2xl font-bold text-white", font.className)}>
          {process.env.sitename}
        </h1>
      </Link>
      </p>


						<div className="flex gap-6 pb-5">
            <a  href={linkedin}
        target="_blank"
        rel="noopener noreferrer"
      ><LinkedinIcon style={textColor} className="text-2xl cursor-pointer " /></a>

            
							 <a  href={twitter}
        target="_blank"
        rel="noopener noreferrer"
      ><TwitterIcon style={textColor} className="text-2xl cursor-pointer " /></a>
							 
               <a  href={instagram}
        target="_blank"
        rel="noopener noreferrer"
      ><InstagramIcon style={textColor} className="text-2xl cursor-pointer " /></a>
						</div>
					</ul>
				</div>
				<div className="p-5">
					<ul>
						<p style={textColor} className="text-gray-800 font-bold text-2xl pb-4">Legal Links</p>
						<li className="text-gray-500 text-md pb-2 font-semibold hover:white cursor-pointer">
							Privacy Policy
						</li>
						<li className="text-gray-500 text-md pb-2 font-semibold hover:{hover} cursor-pointer">
							Refund Policy
						</li>
						<li className="text-gray-500 text-md pb-2 font-semibold hover:{hover} cursor-pointer">
							Terms Of Services
						</li>
						
					</ul>
				</div>
				<div className="p-5">
					<ul>
						<p style={textColor} className="text-gray-800 font-bold text-2xl pb-4">Quick Links</p>
						<li className="text-gray-500 text-md pb-2 font-semibold hover:{hover} cursor-pointer">
							About Us
						</li>
						<li className="text-gray-500 text-md pb-2 font-semibold hover:{hover} cursor-pointer">
							Products
						</li>
						<li className="text-gray-500 text-md pb-2 font-semibold hover:{hover} cursor-pointer">
							Pricing
						</li>
						
						<li className="text-gray-500 text-md pb-2 font-semibold hover:{hover} cursor-pointer">
							FAQs
						</li>
					</ul>
				</div>
				<div className="p-5">
					<ul>
						<p style={textColor} className="text-gray-800 font-bold text-2xl pb-4">Support</p>
						<Link href="/contact" ><li className="text-gray-500 text-md pb-2 font-semibold hover:{hover} cursor-pointer">
							Contact Us
						</li></Link>
						<li className="text-gray-500 text-md pb-2 font-semibold hover:{hover} cursor-pointer">
						📧 contact@landrific.online
						</li>
						
					</ul>
				</div>
			</div>
			<div className="h-full bg-[#111827] overflow-auto flex flex-col justify-center items-center text-center  p-5 ">
				<h1 style={textColor} className=" text-gray-800 font-semibold">
        © {currentYear} All rights reserved
					
				</h1>
			</div>
		</>
	);
}
