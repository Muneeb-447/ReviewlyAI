import Sidebar from '@/components/homepage/Sidebar'

export default function MarketingLayout({ children }) {
  return (
    <div className="flex">
    <Sidebar />
      <main>{children}</main>
   
    </div>
  );
}