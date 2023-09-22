"use client";
import { useRouter } from 'next/router'
import React, { useEffect, useState } from "react";
import "./style.css"
import { Heading } from "@/components/heading";
import { Settings } from "lucide-react";
import { LucidePaperclip } from "lucide-react";
import Link from "next/link";


import 'bootstrap/dist/css/bootstrap.min.css';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Table from 'react-bootstrap/Table';
import { BiPaperPlane, BiCloudDownload } from "react-icons/bi";
import html2canvas from 'html2canvas';


import {
    
    TableBody,
    TableCell,
    TableHead,
    
    TableHeader,
    TableRow,
  } from "@/components/ui/table"


  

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
  
  
  export const LandingContent99 = () => {
    const router = useRouter();
    const [jsonData, setJsonData] = useState([]);
  
    useEffect(() => {
      async function fetchData() {
        try {
          if (!router.query.id) {
            throw new Error('Missing customerEmail in query parameters');
          }
  
          const customerEmail = router.query.id;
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
    }, [router.query.id]); // Re-fetch data whenever the query parameter changes

    
    

   
    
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
      <div style={{ padding: '10px'}}>
      <div className="glass-div">
    

  
      <div id="invoiceCapture">
        <div className="d-flex flex-row justify-content-between align-items-start bg-light w-100 p-4">
          <div className="w-100">
            <h4 className="fw-bold my-2">{invoiceInfo.billFrom}</h4>
            <h6 className="fw-bold text-secondary mb-1">
              Invoice #: {invoiceInfo.invoiceNumber}
            </h6>
          </div>
          <div className="text-end ms-4">
            
            <div className={invoiceInfo.status}>{invoiceInfo.status}</div>
          </div>
        </div>
        <div className="p-4">
          <Row className="mb-4">
            <Col md={4}>
              <div className="fw-bold">Billed to:</div>
              <div>Customer Name</div>
              <div>Customer Address</div>
              <div>{invoiceInfo.email}</div>
            </Col>
            
            <Col md={4}>
              <div className="fw-bold mt-2">Date Of Purchase:</div>
              <div>{invoiceInfo.date}</div>
            </Col>
            <Col md={4}>
              <div className="fw-bold">Period:</div>
              <div>{invoiceInfo.date_from} {"-"} {invoiceInfo.date_to}</div>
              
            </Col>
          </Row>
          <Table className="mb-0">
            <thead>
              <tr>
                
                <th>DESCRIPTION</th>
                <th className="text-end">PRICE</th>
                
              </tr>
            </thead>
            <tbody>
              
                <tr >
                  
                  <td>{invoiceInfo.name}</td>
                  <td className="text-end" style={{ width: '100px' }}>{invoiceInfo.currency} {invoiceInfo.total}</td>
                  
                </tr>
            
            </tbody>
          </Table>
          <Table>
            <tbody>
              <tr>
                <td>&nbsp;</td>
                <td>&nbsp;</td>
                <td>&nbsp;</td>
              </tr>
              
              <tr className="text-end">
                <td></td>
                <td className="fw-bold" style={{ width: '100px' }}>TOTAL</td>
                <td className="text-end" style={{ width: '100px' }}>{invoiceInfo.currency} {invoiceInfo.total}</td>
              </tr>
            </tbody>
          </Table>
          {invoiceInfo.notes && (
            <div className="bg-light py-3 px-4 rounded">
              {invoiceInfo.notes}
            </div>
          )}
        </div>
      </div>
      <div className="pb-4 px-4">
        <Row>
          <Col md={6}>
            <Button variant="primary" className="d-block w-100" >
              <BiPaperPlane style={{ width: '15px', height: '15px', marginTop: '-3px' }} className="me-2" />Send Invoice
            </Button>
          </Col>
          <Col md={6}>
            <Button variant="outline-primary" className="d-block w-100 mt-3 mt-md-0" >
              <BiCloudDownload style={{ width: '16px', height: '16px', marginTop: '-3px' }} className="me-2" />
              Download Copy
            </Button>
          </Col>
        </Row>
      </div>
      <hr className="mt-4 mb-3" />
      
  </div>
    </div>
    )

};

