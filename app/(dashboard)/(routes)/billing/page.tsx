"use client";

import React, { useEffect, useState } from "react";
import "./style.css";
import { Heading } from "@/components/heading";
import { LucidePaperclip } from "lucide-react";
import Link from "next/link";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

// Define the types for your data
type Transaction = {
  id: string;
  transactionStatus: string;
  currency: string;
  netPriceInUSD: number;
  createDate: string; // Assuming it's a string, but it could be a Date
  nextCharge: string | null; // Assuming it's a string or null
};

async function getData(): Promise<Transaction[]> {
  try {
    const customerEmail = "digi.vcc@gmail.com";
    const apiUrl = `https://sandbox-api.transaction.cloud/v1/transactions/${customerEmail}`;

    const response = await fetch(apiUrl, {
      method: "GET",
      headers: {
        Authorization: "API_LJ3Q6MBSGF24754YR9:M1QNX391NB5E1KYYWL", // Replace with your actual credentials
      },
    });

    if (!response.ok) {
      throw new Error("API Request failed");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("An error occurred:", error);
    throw error; // Rethrow the error so that the caller can handle it
  }
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toISOString();
}

function formatCurrency(currencyCode: string, netPriceInUSD: number): string {
  const formatted = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currencyCode,
  }).format(netPriceInUSD); // We format 0 to get the currency symbol without a specific amount

  return formatted;
}

function extractLastPart(transactionStatus: string): string {
  const parts = transactionStatus.split("_");
  return parts[parts.length - 1];
}

export default function App() {
  const [jsonData, setJsonData] = useState<Transaction[]>([]);

  useEffect(() => {
    let isMounted = true;

    async function fetchData() {
      try {
        const result = await getData();
        if (isMounted) {
          setJsonData(result);
        }
      } catch (error) {
        console.error("An error occurred:", error);
      }
    }

    fetchData();

    return () => {
      isMounted = false;
    };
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
        />
      </div>
      <br />
      <div className="px-4 lg:px-8 space-y-4">
        <div className="text-muted-foreground text-sm">
          <Table
            style={{ paddingLeft: "35px" }}
            aria-label="Example static collection table"
          >
            <TableHeader>
              <TableHead>ORDER</TableHead>
              <TableHead>STATUS</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Expired On</TableHead>
              <TableHead>Details</TableHead>
            </TableHeader>
            <TableBody>
              {jsonData.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>
                    <div>
                      {item.id}
                      <br />
                      <small>{formatDate(item.createDate)}</small>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className={extractLastPart(item.transactionStatus)}>
                      {extractLastPart(item.transactionStatus)}
                    </div>
                  </TableCell>
                  <TableCell>
                    {formatCurrency(item.currency, item.netPriceInUSD)}
                  </TableCell>
                  <TableCell>
                    {item.nextCharge ? formatDate(item.nextCharge) : "Lifetime"}
                  </TableCell>
                  <TableCell>
                    <Link href={`/details/${item.id}`}>
                      <b style={{ fontSize: "15px" }}>{"->"}</b>
                    </Link>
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
