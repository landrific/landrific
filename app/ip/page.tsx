"use client";

import React, { useState, useEffect } from 'react';
import { incrtrialUser } from '@/lib/register_users';

const UserIPAddress: React.FC = () => {
  const [ipAddress, setIpAddress] = useState<string | null>(null);

 
  
 
    const fetchUserIP = async () => {
      try {
        const response = await fetch('https://api.ipify.org?format=json');
        const data = await response.json();
        setIpAddress(data.ip);
        

        return data.ip
      } catch (error) {
        console.error('Error fetching IP address:', error);
      }
    };

    // Call the function to fetch the user's IP address
    fetchUserIP();
  

    
  
  

  return (
    <div>
      <h2>Your IP Address:</h2>
      {ipAddress ? <p>{ipAddress}</p> : <p>Loading...</p>}
    </div>
  );
};

export default UserIPAddress;
