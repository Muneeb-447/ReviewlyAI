import React from 'react'
import AddDocument from '@/components/homepage/AddDocument'
import ReviewOptions from '@/components/homepage/ReviewOptions'
import ReviewFeedback from '@/components/homepage/ReviewFeedback'
const page = () => {
  return (
    <div className="bg-[#f7f8f5] px-4">

    <h2 className="px-5 pt-4 max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-[#193D32] sm:text-lg lg:text-xl ">
  Bring your document. Tell us what matters.{" "}
  <span className="text-[#477A62]">Let’s make it better.</span>
</h2>

      <div className="grid grid-cols-5 gap-6 p-4">

        <div className="col-span-3">

          <AddDocument className="" />
        </div>

        <div className="col-span-2">

          <ReviewOptions className="" />
        </div>


      </div>

<div className="p-4 pb-8">

      <ReviewFeedback />
</div>
    </div>
  )
}

export default page
