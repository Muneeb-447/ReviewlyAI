import React from 'react'
import AddDocument from '@/components/homepage/AddDocument'
import ReviewOptions from '@/components/homepage/ReviewOptions'
import ReviewFeedback from '@/components/homepage/ReviewFeedback'
const page = () => {
  return (
    <div className="bg-[#f7f8f5] px-3 sm:px-4">

    <h2 className="max-w-4xl px-1 pt-4 text-xl font-semibold leading-snug tracking-tight text-[#193D32] sm:text-2xl lg:text-3xl">
  Bring your document. Tell us what matters.{" "}
  <span className="text-[#477A62]">Let’s make it better.</span>
</h2>

      <div className="grid min-w-0 grid-cols-1 gap-4 py-4 sm:gap-6 sm:py-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(320px,0.9fr)]">

        <div className="min-w-0">

          <AddDocument className="" />
        </div>

        <div className="min-w-0">

          <ReviewOptions className="" />
        </div>


      </div>

<div className="pb-8 pt-1">

      <ReviewFeedback />
</div>
    </div>
  )
}

export default page
