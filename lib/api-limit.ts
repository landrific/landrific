import { auth, currentUser } from "@clerk/nextjs";


import { MAX_FREE_COUNTS } from "@/constants";
import { register } from "./register_users";
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export const incrementApiLimit = async () => {
  const { userId } = auth();

  const user = await currentUser();
  
  let myInteger: number = 10;




  if (!userId) {
    return;
  }

  const userApiLimit = await prisma.userApiLimit.findUnique({
    where: { userId: userId },
  });

  if (userApiLimit) {
    await prisma.userApiLimit.update({
      where: { userId: userId },
      data: { count: userApiLimit.count + 1  },
    });
    
  } else {
    await prisma.userApiLimit.create({
      data: { userId: userId, count: 1 },
    });
    
  }
};

export const ImagePrompt = async (prompt: string, amount: string, resolution: string) => {
  const { userId } = auth();

  const user = await currentUser();
  


  if (!userId) {
    return;
  }

  const userApiLimit = await prisma.userApiLimit.findUnique({
    where: { userId: userId },
  });

  if (userApiLimit) {
    await prisma.userApiLimit.update({
      where: { userId: userId },
      data: { IMAGEprompt: prompt  },
    });

    await prisma.prompts.create({
      data: { prompts: prompt, amount: amount, resolution: resolution },
    });
    
  } else {
   
    
  }
};

export const CodePrompt = async (command: string) => {
  const { userId } = auth();

  const user = await currentUser();
  
  let myInteger: number = 10;




  if (!userId) {
    return;
  }

  const userApiLimit = await prisma.userApiLimit.findUnique({
    where: { userId: userId },
  });

  if (userApiLimit) {
    await prisma.userApiLimit.update({
      where: { userId: userId },
      data: { CODEprompt: command  },
    });
    
  } else {
   
    
  }
};

export const TRIALPrompt = async (command: string) => {
  const { userId } = auth();

  const user = await currentUser();
  
  let myInteger: number = 10;




  if (!userId) {
    return;
  }

  

  try {
    // Create a new record in the 'trial' table with the 'TRIALprompt' field set to 'command'
    const newData = await prisma.trial.create({
      data: { TRIALprompt: command },
    });

    // Handle success, if needed
    console.log('New record created:', newData);
  } catch (error) {
    // Handle errors
    console.error('Error creating record:', error);
  } finally {
    
  }

    
    
  
};

export const checkApiLimit = async () => {
  const { userId } = auth();

  if (!userId) {
    return false;
  }

  const userApiLimit = await prisma.userApiLimit.findUnique({
    where: { userId: userId },
  });

  if (!userApiLimit || userApiLimit.count < MAX_FREE_COUNTS) {
    return true;
  } else {
    return false;
  }
};

export const getApiLimitCount = async () => {
  const { userId } = auth();

  if (!userId) {
    return 0;
  }

  const userApiLimit = await prisma.userApiLimit.findUnique({
    where: {
      userId
    }
  });

  if (!userApiLimit) {
    return 0;
  }

  

  return userApiLimit.count;
};

export const getUsageLimit = async () => {
  const { userId } = auth();

  if (!userId) {
    return 0;
  }

  const users = await prisma.users.findUnique({
    where: {
      userId
    }
  });

  if (!users) {
    return 0;
  }

  return users.max_usage;
};


export const DtaIsmail = async () => {
  const { userId } = auth();

  const user = await currentUser();
  

  if (!userId) {
    return;
  }

  return "user?.firstName";
};