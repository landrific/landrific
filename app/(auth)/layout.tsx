import { Analytics } from '@vercel/analytics/react';

const AuthLayout = ({
  children
}: {
  children: React.ReactNode;
}) => {

  
  return ( 
    <main className="">
      {children}
      <Analytics />
    </main>
  );
}
 
export default AuthLayout;