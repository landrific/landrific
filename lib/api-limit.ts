import { auth, currentUser } from "@clerk/nextjs";

import prismadb from "@/lib/prismadb";
import { MAX_FREE_COUNTS } from "@/constants";
import { register } from "./register_users";

export const incrementApiLimit = async () => {
  const { userId } = auth();

  const user = await currentUser();
  
  let myInteger: number = 10;




  if (!userId) {
    return;
  }

  const userApiLimit = await prismadb.userApiLimit.findUnique({
    where: { userId: userId },
  });

  if (userApiLimit) {
    await prismadb.userApiLimit.update({
      where: { userId: userId },
      data: { count: userApiLimit.count + 1  },
    });
    
  } else {
    await prismadb.userApiLimit.create({
      data: { userId: userId, count: 1 },
    });
    
  }
};

export const ImagePrompt = async (command: string) => {
  const { userId } = auth();

  const user = await currentUser();
  
  let myInteger: number = 10;




  if (!userId) {
    return;
  }

  const userApiLimit = await prismadb.userApiLimit.findUnique({
    where: { userId: userId },
  });

  if (userApiLimit) {
    await prismadb.userApiLimit.update({
      where: { userId: userId },
      data: { IMAGEprompt: command  },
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

  const userApiLimit = await prismadb.userApiLimit.findUnique({
    where: { userId: userId },
  });

  if (userApiLimit) {
    await prismadb.userApiLimit.update({
      where: { userId: userId },
      data: { CODEprompt: command  },
    });
    
  } else {
   
    
  }
};

export const TRIALPrompt = async (command: string) => {
 
  
 
  try {
    // Create a new record in the 'trial' table with the 'TRIALprompt' field set to 'command'
    const newData = await prismadb.trial.create({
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


export const TRIALUsers = async (email: string) => {
 
  
  const users = await prismadb.trialUsers.findUnique({
    where: { email: email },
  });

  if (users) {
    await prismadb.trialUsers.update({
      where: { email: email },
      data: { email: email  },
    });
    
  } else {
    await prismadb.trialUsers.create({
      data: { email: email },
    });
    
  }
    
    
  
};

export const checkApiLimit = async () => {
  const { userId } = auth();

  if (!userId) {
    return false;
  }

  const userApiLimit = await prismadb.userApiLimit.findUnique({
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

  const userApiLimit = await prismadb.userApiLimit.findUnique({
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

  const users = await prismadb.users.findUnique({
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