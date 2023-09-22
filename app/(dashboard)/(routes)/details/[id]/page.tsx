"use client";

import React, { useEffect, useState, useRef } from "react";
import "./style.css"
import "./invoice.css"
import { cn } from "@/lib/utils";
import Image from "next/image"

import Link from "next/link";
import { Montserrat } from "next/font/google";
const font = Montserrat({ weight: '600', subsets: ['latin'] });

import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import Table from 'react-bootstrap/Table';

import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

import { auth, currentUser } from "@clerk/nextjs";


  

  // Define a function to get the currency symbol
function getCurrencySymbol(currencyCode) {
  // Define a mapping of currency codes to symbols
  const currencySymbols = {
    USD: '$', // US Dollar
    EUR: '€', // Euro
    GBP: '£', // British Pound
    // Add more currency codes and symbols as needed
  };

  // Check if the provided currency code exists in the mapping
  if (currencyCode in currencySymbols) {
    return currencySymbols[currencyCode]; // Return the corresponding symbol
  }

  // If the currency code is not found in the mapping, return the code itself
  return currencyCode;
}
  
  // Function to manually map currency codes to symbols
  function getlastunder(transactionStatus) {
    if (transactionStatus) {
    const parts = transactionStatus.split("_");
    return parts[parts.length - 1];
    }
  }
  
  function switchDate(createDate: string): string {
    if (createDate) {

    const monthShortNames = [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    ];

// Split the string into date and time parts
const [datePart, timePart] = createDate.split('T');

// Split the date part into year, month, and day
const [year, month, day] = datePart.split('-');

// Remove the "Z" from the time part
const timeWithoutZ = timePart.replace('Z', '');

// Split the time part into hour, minute, second, and millisecond
const [hour, minute, secondWithMilli] = timeWithoutZ.split(':');

// Split the secondWithMilli into second and millisecond
const [second, millisecond] = secondWithMilli.split('.');

// Get the short month name
const shortMonth = monthShortNames[parseInt(month, 10) - 1];

// Convert the hour to 12-hour format and get AM or PM
let amOrPm = "AM";
let hour12 = parseInt(hour, 10);
if (hour12 >= 12) {
  amOrPm = "PM";
  if (hour12 > 12) {
    hour12 -= 12;
  }
} else if (hour12 === 0) {
  hour12 = 12;
}

const date = shortMonth + " " + day + ", " + year + " " + hour12 + ":" + minute + " " + amOrPm;
    
return date;
    }
  }
  
  function switchPeriod(createDate: string): string {
    if (createDate) {

    const monthShortNames = [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    ];

// Split the string into date and time parts
const [datePart, timePart] = createDate.split('T');

// Split the date part into year, month, and day
const [year, month, day] = datePart.split('-');

// Remove the "Z" from the time part
const timeWithoutZ = timePart.replace('Z', '');

// Split the time part into hour, minute, second, and millisecond
const [hour, minute, secondWithMilli] = timeWithoutZ.split(':');

// Split the secondWithMilli into second and millisecond
const [second, millisecond] = secondWithMilli.split('.');




const date = month + "/" + day + "/" + year;
    
return date;
    }
  }

  const getUserData = async () => {
    const { userId } = auth(); // Use auth().currentUser to get the current user
  
    const user = await currentUser();

    if (!user) {
      return null; // Return null when the user is not authenticated
    }
  
     const fullName: string = user.firstName + " " + user.lastName; // Assuming the user's full name is stored in displayName
  
    return fullName || ''; // Return the full name or an empty string if it's not available
  };

  export default function Page({ params }: { params: { id: string } }) {
  const yy = "await getUserData()";

  

  const [jsonData, setJsonData] = useState([]);
  
  const divRef = useRef(null);

  const handleDownload = () => {
    const divElement = divRef.current;

    // Ensure the div element exists
    if (!divElement) {
      return;
    }

    // Use html2canvas to capture the content
    html2canvas(divElement).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');

      // Calculate PDF dimensions based on the div's content
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      // Add the captured image as a page to the PDF
      pdf.addImage(imgData, 'PNG', 0, 0, 210, 120); // Adjust dimensions as needed

      // Download the PDF
      pdf.save('Landrific-INV.pdf');
    });
  };


    useEffect(() => {
      async function fetchData() {
        try {
          
  
          const customerEmail = params.id;
          const apiUrl = `https://sandbox-api.transaction.cloud/v1/transaction/${customerEmail}`;
  
          const response = await fetch(apiUrl, {
            method: 'GET',
            headers: {
              Authorization: 'API_LJ3Q6MBSGF24754YR9:M1QNX391NB5E1KYYWL', // Replace with your actual credentials
            },
          });
  
          if (!response.ok) {
            throw new Error(`API Request failed with status: ${response.status}`);
          }
  
          const data = await response.json();
          setJsonData(data);
        } catch (error) {
          console.error('An error occurred:', error);
          // Handle errors here, e.g., display an error message to the user
        }
      }
  
      fetchData();
    }, [params.id]); // Re-fetch data whenever the query parameter changes

    
    

   
    
    const invoiceInfo = jsonData ? {
      billFrom: "Landrific",
      invoiceNumber: jsonData.id,
      currency: getCurrencySymbol(jsonData.currency),
      total: jsonData.netPrice,
      name: jsonData.productName,
      subTotal: 300.00,
      taxAmount: 50.00,
      discountAmount: 0.00,
      notes: 'Thank you for your business!',
      email: jsonData.email,
      date: switchDate(jsonData.createDate),
      status: getlastunder(jsonData.transactionStatus),
      date_from: switchPeriod(jsonData.createDate),
      date_to: switchPeriod(jsonData.nextCharge),
    } : null;


  return (
 

    <div  style={{ padding: '10px'}}>
      <div className="glass-div">
    

      <Link href="/billing">{'<- Back'}</Link> <br></br>

      <div ref={divRef} id="invoiceCapture">
      <div className="invoice-header">
        <div className="invoice-header-left">
        <div className="relative h-8 w-8 mr-4">
          <Image fill alt="Logo" src="/logo.png" />
        </div>
        <h1 className={cn("", font.className)}>
          Landrific Ai
        </h1>
          <h6 className="">
            Invoice #: {invoiceInfo?.invoiceNumber}
          </h6>
        </div>
        <div className={invoiceInfo?.status}>
          
            {invoiceInfo?.status}
          
        </div>
      </div>
      <div className="invoice-body">
        <div className="customer-info">
          <div className="billed-to">
            <div className="fw-bold">Billed to:</div>
            <div>{yy}</div>
            <div>Customer Address</div>
            <div>{invoiceInfo?.email}</div>
          </div>
          <div className="date-period">
            <div className="fw-bold">Date Of Purchase:</div>
            <div>{invoiceInfo?.date}</div>
            
          </div>
        </div>
        <table className="invoice-table">
          <thead>
            <tr>
              <th>DESCRIPTION</th>
              <th>Period</th>
              <th className="text-end">PRICE</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{invoiceInfo?.name}</td>
              <td>{invoiceInfo?.date_from} - {invoiceInfo?.date_to}</td>
              <td className="text-end price">
                {invoiceInfo?.currency} {invoiceInfo?.total}
              </td>
            </tr>
          </tbody>
        </table>
        <table className="total-table">
          <tbody>
            <tr>
              <td></td>
              <td></td>
              <td></td>
            </tr>
            <tr className="text-end">
              <td></td>
              <td className="fw-bold">TOTAL</td>
              <td className="text-end total-price">
                {invoiceInfo?.currency} {invoiceInfo?.total}
              </td>
            </tr>
          </tbody>
        </table>
        {invoiceInfo?.notes && (
          <div className="notes">
            <div className="bg-light py-3 px-4 rounded">
              {invoiceInfo?.notes}
            </div>
          </div>
        )}
      </div>
    </div>
      <button  onClick={handleDownload} className="download-button">
        Download Invoice
      </button>
      <style jsx>{`
        .download-button {
          background-color: #007bff; /* Button background color */
          color: #fff; /* Button text color */
          border: none;
          padding: 10px 20px;
          font-size: 16px;
          cursor: pointer;
          border-radius: 5px;
          display: flex;
           justifyContent: flex-end;
        }

        .download-button:hover {
          background-color: #0056b3; /* Button background color on hover */
        }
      `}</style>
      
  </div>
    
    
  <hr className="mt-4 mb-3" />

  </div>
  )
}
