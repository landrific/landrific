import { auth, currentUser } from "@clerk/nextjs";
import { NextResponse } from "next/server";

import prismadb from "@/lib/prismadb";
import { Pay } from "@/lib/stripe";
import { absoluteUrl } from "@/lib/utils";

const settingsUrl = absoluteUrl("/settings"); 

export async function GET() {
  try {
    const { userId } = auth();
    const user = await currentUser();

    if (!userId || !user) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const userSubscription = await prismadb.userSubscription.findUnique({
      where: {
        userId
      }
    })

    if (userSubscription && userSubscription.PayCustomerId) {
      const PaySession = await Pay.billingPortal.sessions.create({
        customer: userSubscription.PayCustomerId,
        return_url: settingsUrl,
      })

      return new NextResponse(JSON.stringify({ url: PaySession.url }))
    }

    const PaySession = await Pay.checkout.sessions.create({
      success_url: settingsUrl,
      cancel_url: settingsUrl,
      payment_method_types: ["card"],
      mode: "subscription",
      billing_address_collection: "auto",
      customer_email: user.emailAddresses[0].emailAddress,
      line_items: [
        {
          price_data: {
            currency: "USD",
            product_data: {
              name: "Landrific Ai Pro",
              description: "Unlimited AI Generations"
            },
            unit_amount: 2900,
            recurring: {
              interval: "month"
            }
          },
          quantity: 1,
        },
      ],
      metadata: {
        userId,
      },
    })

    return new NextResponse(JSON.stringify({ url: PaySession.url }))
  } catch (error) {
    console.log("[Pay_ERROR]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
};
