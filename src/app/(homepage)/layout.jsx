import { auth } from "@/auth";
import Navbar from '@/components/homepage/Navbar'
export default async function MarketingLayout({ children }) {

  const session = await auth();
  return (
    <div className="flex">
   
    <div className="flex flex-col flex-1">
<Navbar  user={session?.user ?? null} />
      <main>{children}</main>
    </div>
   
    </div>
  );
}