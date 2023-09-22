'use client'
import React, { useState, useEffect } from 'react'
import { useAuth } from "@clerk/nextjs";
import { MAX_FREE_COUNTS } from '@/constants';
import Image from "next/image"
import Link from "next/link"
import { auth, currentUser } from "@clerk/nextjs";
import Script from 'next/script'
import Navbar from './navbar';
import { getApiLimitCount } from '@/lib/api-limit';

const DtaIsmail = async () => {
  const { userId } = auth();

  const user = await currentUser();
  

  if (!userId) {
    return;
  }
const dd = await getApiLimitCount();

  

  return dd;
};

DtaIsmail();

export const PricingTable = () => {

  const [isAnnual, setIsAnnual] = useState<boolean>(true)
  const padd = {
    paddingBottom: '10rem',
    width: '60rem'
   
  };
  const { isSignedIn } = useAuth();


  const [data, setData] = useState(""); // Define a state variable 'data'

// Call the getData function to retrieve the data
const fetchData = async () => {
  try {
    

    const user = await getApiLimitCount();
    
   

    const fetchedData = user;

    

    return fetchedData; // Return the data
  } catch (error) {
    console.error("Error fetching data:", error);
    return ""; // Return null or an error message to indicate an error
  }
};

// Call the fetchData function to retrieve the data when the component mounts
useEffect(() => {
  fetchData();
}, []);

// info set to 'link' + data (assuming data is available)
const info = data;


  // plan standard - //monthly : annual
  const premium = isAnnual ? "TC-PR_1EVZXkm" : "TC-PR_RXW75nm";

  // lifetime
  const lifetime ="TC-PR_1d6l7jR";

  return (
    <div>
       <br></br> <br></br> <br></br> <br></br>
      


        <script src="https://cdn.transaction.cloud/latest/widget.min.js" type="text/javascript" async />
      

     {/* Pricing toggle */}

<div  className="flex justify-center max-w-[14rem] m-auto mb-8 lg:mb-16" style={{display: 'none'}}>
        <div className="relative flex w-full p-1 bg-white dark:bg-slate-900 rounded-full">
        <span className="absolute inset-0 m-1 pointer-events-none" aria-hidden="true">
            <span className={`absolute inset-0 w-1/2 bg-indigo-500 rounded-full shadow-sm shadow-indigo-950/10 transform transition-transform duration-150 ease-in-out ${isAnnual ? 'translate-x-0' : 'translate-x-full'}`}></span>
          </span>
          <button
            className={`relative flex-1 text-sm font-medium h-8 rounded-full focus-visible:outline-none focus-visible:ring focus-visible:ring-indigo-300 dark:focus-visible:ring-slate-600 transition-colors duration-150 ease-in-out ${isAnnual ? 'text-white' : 'text-slate-500 dark:text-slate-400'}`}
            onClick={() => setIsAnnual(true)}
            aria-pressed={isAnnual}
          >
            Monthly <span className={`${isAnnual ? 'text-indigo-200' : 'text-slate-400 dark:text-slate-500'}`}></span>
          </button>
          <button
            className={`relative flex-1 text-sm font-medium h-8 rounded-full focus-visible:outline-none focus-visible:ring focus-visible:ring-indigo-300 dark:focus-visible:ring-slate-600 transition-colors duration-150 ease-in-out ${isAnnual ? 'text-slate-500 dark:text-slate-400' : 'text-white'}`}
            onClick={() => setIsAnnual(false)}
            aria-pressed={isAnnual}
          >
            Annualy -30%
          </button>

         
        </div>
      </div>

    <div style={padd} className="max-w-sm mx-auto grid gap-6 lg:grid-cols-3 items-start lg:max-w-none">
     

  {/* Pricing tab 1 */}
  <div className="h-full">
    <div className="relative flex flex-col h-full p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-900 shadow shadow-slate-950/5">
      <div className="mb-5">
        <div className="text-slate-900 dark:text-slate-200 font-semibold mb-1">Free</div>
        <div className="inline-flex items-baseline mb-2">
          <span className="text-slate-900 dark:text-slate-200 font-bold text-3xl">$</span>
          <span className="text-slate-900 dark:text-slate-200 font-bold text-4xl">{isAnnual ? '0' : '0'}</span>
          <span className="text-slate-500 font-medium">/month</span>
        </div>
        <div className="text-sm text-slate-500 mb-5">Start for Free, Create More</div>
        <a className="w-full inline-flex justify-center whitespace-nowrap rounded-lg bg-indigo-500 px-3.5 py-2.5 text-sm font-medium text-white shadow-sm shadow-indigo-950/10 hover:bg-indigo-600 focus-visible:outline-none focus-visible:ring focus-visible:ring-indigo-300 dark:focus-visible:ring-slate-600 transition-colors duration-150" href={isSignedIn ? "/dashboard" : "/sign-up"}>
          Purchase Plan
        </a>
      </div>
      <div className="text-slate-900 dark:text-slate-200 font-medium mb-3">Includes:</div>
      <ul className="text-slate-600 dark:text-slate-400 text-sm space-y-3 grow">
        <li className="flex items-center">
          <svg className="w-3 h-3 fill-emerald-500 mr-3 shrink-0" viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg">
            <path d="M10.28 2.28L3.989 8.575 1.695 6.28A1 1 0 00.28 7.695l3 3a1 1 0 001.414 0l7-7A1 1 0 0010.28 2.28z" />
          </svg>
          <span>{MAX_FREE_COUNTS} Free Generations</span>
        </li>
        <li className="flex items-center">
          <svg className="w-3 h-3 fill-emerald-500 mr-3 shrink-0" viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg">
            <path d="M10.28 2.28L3.989 8.575 1.695 6.28A1 1 0 00.28 7.695l3 3a1 1 0 001.414 0l7-7A1 1 0 0010.28 2.28z" />
          </svg>
          <span>Ai Chatbot Assistant</span>
        </li>
        <li className="flex items-center">
          <svg className="w-3 h-3 fill-emerald-500 mr-3 shrink-0" viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg">
            <path d="M10.28 2.28L3.989 8.575 1.695 6.28A1 1 0 00.28 7.695l3 3a1 1 0 001.414 0l7-7A1 1 0 0010.28 2.28z" />
          </svg>
          <span>Generate Images</span>
        </li>
        <li className="flex items-center">
          <svg className="w-3 h-3 fill-emerald-500 mr-3 shrink-0" viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg">
            <path d="M10.28 2.28L3.989 8.575 1.695 6.28A1 1 0 00.28 7.695l3 3a1 1 0 001.414 0l7-7A1 1 0 0010.28 2.28z" />
          </svg>
          <span>Generate Videos/Audios</span>
        </li>
        <li className="flex items-center">
          <svg className="w-3 h-3 fill-emerald-500 mr-3 shrink-0" viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg">
            <path d="M10.28 2.28L3.989 8.575 1.695 6.28A1 1 0 00.28 7.695l3 3a1 1 0 001.414 0l7-7A1 1 0 0010.28 2.28z" />
          </svg>
          <span>Ai Coding Assistant</span>
        </li>
       
      </ul>
    </div>
  </div>

  {/* Pricing tab 2 */}
  <div className="h-full">
    <div className="relative flex flex-col h-full p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-900 shadow shadow-slate-950/5">
      <div className="absolute top-0 right-0 mr-6 -mt-4">
        <div className="inline-flex items-center text-xs font-semibold py-1.5 px-3 bg-emerald-500 text-white rounded-full shadow-sm shadow-slate-950/5">Most Popular</div>
      </div>            
      <div className="mb-5">
        <div className="text-slate-900 dark:text-slate-200 font-semibold mb-1">Premium</div>
        <div className="inline-flex items-baseline mb-2">
          <span className="text-slate-900 dark:text-slate-200 font-bold text-3xl">$</span>
          <span className="text-slate-900 dark:text-slate-200 font-bold text-4xl">{isAnnual ? '29.99' : '14.99'}</span>
          <span className="text-slate-500 font-medium">{isAnnual ? '/month' : '/month'}</span>
        </div>
        <div className="text-sm text-slate-500 mb-5">Begin Your Creative Journey</div>
      
     
       
 
        <Link className="w-full inline-flex justify-center whitespace-nowrap rounded-lg bg-indigo-500 px-3.5 py-2.5 text-sm font-medium text-white shadow-sm shadow-indigo-950/10 hover:bg-indigo-600 focus-visible:outline-none focus-visible:ring focus-visible:ring-indigo-300 dark:focus-visible:ring-slate-600 transition-colors duration-150" 
        href={isSignedIn ? "https://hosted.transaction.cloud/payment/product/" + premium + info :   "/sign-up" }>
       
       Purchase Plan
    
     </Link>
    

       
         
      </div>
      <div className="text-slate-900 dark:text-slate-200 font-medium mb-3">Includes:</div>
      <ul className="text-slate-600 dark:text-slate-400 text-sm space-y-3 grow">
        <li className="flex items-center">
          <svg className="w-3 h-3 fill-emerald-500 mr-3 shrink-0" viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg">
            <path d="M10.28 2.28L3.989 8.575 1.695 6.28A1 1 0 00.28 7.695l3 3a1 1 0 001.414 0l7-7A1 1 0 0010.28 2.28z" />
          </svg>
          <span>Unlimited Free Generations</span>
        </li>
        <li className="flex items-center">
          <svg className="w-3 h-3 fill-emerald-500 mr-3 shrink-0" viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg">
            <path d="M10.28 2.28L3.989 8.575 1.695 6.28A1 1 0 00.28 7.695l3 3a1 1 0 001.414 0l7-7A1 1 0 0010.28 2.28z" />
          </svg>
          <span>Ai Chatbot Assistant</span>
        </li>
        <li className="flex items-center">
          <svg className="w-3 h-3 fill-emerald-500 mr-3 shrink-0" viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg">
            <path d="M10.28 2.28L3.989 8.575 1.695 6.28A1 1 0 00.28 7.695l3 3a1 1 0 001.414 0l7-7A1 1 0 0010.28 2.28z" />
          </svg>
          <span>Generate Images</span>
        </li>
        <li className="flex items-center">
          <svg className="w-3 h-3 fill-emerald-500 mr-3 shrink-0" viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg">
            <path d="M10.28 2.28L3.989 8.575 1.695 6.28A1 1 0 00.28 7.695l3 3a1 1 0 001.414 0l7-7A1 1 0 0010.28 2.28z" />
          </svg>
          <span>Generate Videos/Audios</span>
        </li>
        <li className="flex items-center">
          <svg className="w-3 h-3 fill-emerald-500 mr-3 shrink-0" viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg">
            <path d="M10.28 2.28L3.989 8.575 1.695 6.28A1 1 0 00.28 7.695l3 3a1 1 0 001.414 0l7-7A1 1 0 0010.28 2.28z" />
          </svg>
          <span>Ai Coding Assistant</span>
        </li>
       
      </ul>
    </div>
  </div>

 {/* Pricing tab 3 */}
 <div className="h-full">
    <div className="relative flex flex-col h-full p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-900 shadow shadow-slate-950/5">
    <div className="absolute top-0 right-0 mr-6 -mt-4">
        <div style={{fontSize: '20px'}} className="inline-flex items-center text-xs font-semibold py-1.5 px-3 bg-emerald-500 text-white rounded-full shadow-sm shadow-slate-950/5">🔥</div>
      </div>  
      <div className="mb-5">
        <div className="text-slate-900 dark:text-slate-200 font-semibold mb-1">Lifetime Deal</div>
        <div className="inline-flex items-baseline mb-2">
          <span className="text-slate-900 dark:text-slate-200 font-bold text-3xl">$</span>
          <span className="text-slate-900 dark:text-slate-200 font-bold text-4xl">{isAnnual ? '49.99' : '34.99'}</span>
          <span className="text-slate-500 font-medium">/month</span>
        </div>
        <div className="text-sm text-slate-500 mb-5">Elevate Your Creations</div>
        <Link className="w-full inline-flex justify-center whitespace-nowrap rounded-lg bg-indigo-500 px-3.5 py-2.5 text-sm font-medium text-white shadow-sm shadow-indigo-950/10 hover:bg-indigo-600 focus-visible:outline-none focus-visible:ring focus-visible:ring-indigo-300 dark:focus-visible:ring-slate-600 transition-colors duration-150" 
        href={isSignedIn ? "https://hosted.transaction.cloud/payment/product/" + lifetime + info :   "/sign-up" }>
       
        Purchase Plan
     
      </Link>
      </div>
      <div className="text-slate-900 dark:text-slate-200 font-medium mb-3">Includes:</div>
      <ul className="text-slate-600 dark:text-slate-400 text-sm space-y-3 grow">
        <li className="flex items-center">
          <svg className="w-3 h-3 fill-emerald-500 mr-3 shrink-0" viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg">
            <path d="M10.28 2.28L3.989 8.575 1.695 6.28A1 1 0 00.28 7.695l3 3a1 1 0 001.414 0l7-7A1 1 0 0010.28 2.28z" />
          </svg>
          <span>Unlimited Free Generations</span>
        </li>
        <li className="flex items-center">
          <svg className="w-3 h-3 fill-emerald-500 mr-3 shrink-0" viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg">
            <path d="M10.28 2.28L3.989 8.575 1.695 6.28A1 1 0 00.28 7.695l3 3a1 1 0 001.414 0l7-7A1 1 0 0010.28 2.28z" />
          </svg>
          <span>Ai Chatbot Assistant</span>
        </li>
        <li className="flex items-center">
          <svg className="w-3 h-3 fill-emerald-500 mr-3 shrink-0" viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg">
            <path d="M10.28 2.28L3.989 8.575 1.695 6.28A1 1 0 00.28 7.695l3 3a1 1 0 001.414 0l7-7A1 1 0 0010.28 2.28z" />
          </svg>
          <span>Generate Images</span>
        </li>
        <li className="flex items-center">
          <svg className="w-3 h-3 fill-emerald-500 mr-3 shrink-0" viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg">
            <path d="M10.28 2.28L3.989 8.575 1.695 6.28A1 1 0 00.28 7.695l3 3a1 1 0 001.414 0l7-7A1 1 0 0010.28 2.28z" />
          </svg>
          <span>Generate Videos/Audios</span>
        </li>
        <li className="flex items-center">
          <svg className="w-3 h-3 fill-emerald-500 mr-3 shrink-0" viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg">
            <path d="M10.28 2.28L3.989 8.575 1.695 6.28A1 1 0 00.28 7.695l3 3a1 1 0 001.414 0l7-7A1 1 0 0010.28 2.28z" />
          </svg>
          <span>Ai Coding Assistant</span>
        </li>
       
      </ul>
    </div>
  </div>

</div>
</div>
	)
}

