
import React from "react";
import Main from "@/components/marketing/Main";
import Closing from "@/components/marketing/Closing";
import Hero from "@/components/marketing/Hero";
import Footer from "@/components/marketing/Footer";
const Page = () => {
  return (
    <main className="min-h-screen bg-[#F7F8F5]">

      {/* Hero Section */}
      <Hero/>
      <Main />
   <Closing />
<Footer />
    </main>
  );
};

export default Page;
