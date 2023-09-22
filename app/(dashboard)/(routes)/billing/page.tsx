"use client";

import React, { useEffect, useState } from "react";
import "./style.css"
import { Heading } from "@/components/heading";
import { Settings } from "lucide-react";
import { LucidePaperclip } from "lucide-react";
import Link from "next/link";





import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  
  TableHeader,
  TableRow,
} from "@/components/ui/table"

async function getData() {
  try {
    const customerEmail = 'digi.vcc@gmail.com';
    const apiUrl = `https://sandbox-api.transaction.cloud/v1/transactions/${customerEmail}`;

    const response = await fetch(apiUrl, {
      method: 'GET',
      headers: {
        Authorization: 'API_LJ3Q6MBSGF24754YR9:M1QNX391NB5E1KYYWL', // Replace with your actual credentials
      },
    });

    if (!response.ok) {
      throw new Error('API Request failed');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('An error occurred:', error);
    throw error; // Rethrow the error so that the caller can handle it
  }
}

// Function to manually map currency codes to symbols
function getCurrencySymbol(currencyCode: string, netPriceInUSD: number) {
  const formatted = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currencyCode,
  }).format(netPriceInUSD); // We format 0 to get the currency symbol without a specific amount

  return formatted;
}

// Function to manually map currency codes to symbols
function getlastunder(transactionStatus) {
  const parts = transactionStatus.split("_");
  return parts[parts.length - 1];
}

function switchDate(createDate) {
  const options = {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
  };

  const date = new Date(createDate);
  return date.toLocaleString("en-US", options);
}

export default function App() {
  const [jsonData, setJsonData] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const result = await getData();
      setJsonData(result);
    }

    fetchData();
  }, []);


  return (
    <>
   <div>
  
      <Heading
        title="Billings"
        description="Manage Subscriptions."
        icon={LucidePaperclip}
        iconColor="text-gray-700"
        bgColor="bg-gray-700/10"
      /></div>
   <br></br>
   <div className="px-4 lg:px-8 space-y-4">
        <div className="text-muted-foreground text-sm">
    <Table style={{paddingLeft: '35px'}} aria-label="Example static collection table">
      <TableHeader>
        <TableHead>ORDER</TableHead>
        <TableHead>STATUS</TableHead>
        <TableHead>Price</TableHead>
        <TableHead>Expired On</TableHead>
        <TableHead>Details</TableHead>
      </TableHeader>
      <TableBody>
      {jsonData.map((item, index) => (
         <TableRow key={index}>

            <TableCell>
            <div>
            {item.id}
                  <br />
                  <small >{switchDate(item.createDate)}</small>
                </div>
                </TableCell>
                <TableCell >
<div className={getlastunder(item.transactionStatus)}>
            {getlastunder(item.transactionStatus)}
            </div>
              </TableCell>

              <TableCell>
              {getCurrencySymbol(item.currency, item.netPriceInUSD)}
            </TableCell>

            <TableCell> 
            {item.nextCharge ? switchDate(item.nextCharge) : "Lifetime"}
             </TableCell>
            
             <TableCell> 
             <Link href={`/details/${item.id}`}> <b style={{fontSize: '15px'}}>{"->"}</b></Link>
             </TableCell>
            
        </TableRow>
         ))}
      </TableBody>
    </Table>
    </div>
    </div>
    </>
  );
 
}
