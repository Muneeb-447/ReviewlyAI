import Sidebar from '@/components/homepage/Sidebar'
import Navbar from '@/components/homepage/Navbar'
export default function MarketingLayout({ children }) {
  return (
    <div className="flex">
    <Sidebar className="" />
    <div className="flex flex-col flex-1">
<Navbar />
      <main>{children}</main>
    </div>
   
    </div>
  );
}