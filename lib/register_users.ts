import { useAuth, auth, currentUser } from "@clerk/nextjs";

import prismadb from "@/lib/prismadb";
import { MAX_FREE_COUNTS } from "@/constants";

import axios from 'axios';
import { redirect } from 'next/navigation'
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();


export const register = async () => {
    const { userId } = auth();
  
    const user = await currentUser();
  
    
  
    if (!userId || !user) {
      return false;
    };
  
    const users = await prismadb.users.findUnique({
      where: { id: userId },
    });
  
    const fullName: string = user.firstName + " " + user.lastName;
  
    if (users) {
      await prismadb.users.update({
        where: { id: userId },
        data: { fullname: fullName, username: user.username, email: user.emailAddresses[0].emailAddress},
      });
    } else {
      await prismadb.users.create({
        data: { userId: userId, fullname: fullName, username: user.username, email: user.emailAddresses[0].emailAddress, max_usage: 10 },
      });
    }
  
    if (!users) {
      return 0;
    }
  };


  export const addSubscription = async (transaction_id: string, plan: string, price: string ) => {
    const { userId } = useAuth();
    const user = await currentUser();
  
    if (!userId || !user) {
      return false;
    }
  
    try {
      const existingSubscription = await prisma.userSubscription.findUnique({
        where: { userId: userId },
      });
  
      if (existingSubscription) {
        await prisma.userSubscription.update({
          where: { userId: userId },
          data: {
            PayCustomerId: user.emailAddresses[0].emailAddress,
          },
        });
      } else {
        await prisma.userSubscription.create({
          data: {
            userId: userId,
            PayCustomerId: user.emailAddresses[0].emailAddress,
            PaySubscriptionId: transaction_id,
            PayPlan: plan,
            PayPriceId: price,
          },
        });
      } 
  
      return true;
    } catch (error) {
      console.error("Error:", error);
      return false;
    }
  };