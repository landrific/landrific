import { useAuth } from "@clerk/nextjs";
import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { addSubscription } from "@/lib/register_users";

export default function Example() {
  const { isLoaded, userId, sessionId } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // Function to handle the redirect after 5 seconds
    const redirectAfter5Seconds = () => {
      // Replace 'your-destination-url' with the URL you want to redirect to
      router.push('your-destination-url');
    };

    // Set up a timer for the redirect
    const redirectTimer = setTimeout(redirectAfter5Seconds, 5000); // 5000 milliseconds = 5 seconds

    // Clear the timer when the component unmounts to prevent unexpected redirects
    return () => clearTimeout(redirectTimer);
  }, [router]);

  // In case the user signs out while on the page.
  if (!isLoaded || !userId) {
    return null;
  }
 
  // Create an async function to call addSubscription
  const checkSubscription = async () => {
   
      // Ensure you pass the correct arguments to addSubscription based on your logic.
      await addSubscription("userId", "sessionId", "getToken()");
   
  };

  // Call the async function to check the subscription
  checkSubscription();

  return (
    <div>
      Hello, {userId} your current active session is {sessionId}
    </div>
  );
}
