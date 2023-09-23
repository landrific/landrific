import { auth, currentUser } from "@clerk/nextjs";

import prismadb from "@/lib/prismadb";
import { MAX_FREE_COUNTS, MAX_TRIAL_COUNTS } from "@/constants";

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
    const { userId } = auth();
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

  export const incrtrialUser = async (ip: string) => {
    
    try {
      const userFree = await prisma.trial.findUnique({
        where: {id: ip },
      });
  
      if (userFree) {
        await prisma.trial.update({
          where: { id: ip },
          data: {
            id: ip, count: userFree.count + 1
          },
        });
      } else {
        await prisma.trial.create({
          data: {
            id: ip, count: 1
          },
        });
      } 
  
      return true;
    } catch (error) {
      console.error("Error:", error);
      return false;
    }
  };

  export const checkTRIALLimit = async (ip: string) => {
    
  
    
  
    const trial = await prisma.trial.findUnique({
      where: { id: ip },
    });
  
    if (!trial || trial.count < MAX_TRIAL_COUNTS) {
      return true;
    } else {
      return false;
    }
  };

  export const getTRIALLimitCount = async (ip: string) => {
    
  
    if (!ip) {
      return 0;
    }
  
    const trial = await prisma.trial.findUnique({
      where: {
        id: ip
      }
    });
  
    if (!trial) {
      return 0;
    }
  
    
  
    return trial.count;
  };