import React from 'react'
import { FaChevronRight, FaDollarSign, FaHandPointer, FaLock } from 'react-icons/fa6'
import { FaShare } from "react-icons/fa";

import { GiReturnArrow } from 'react-icons/gi'
const Multitext = () => {
  return (
    <>
      
<main>
<section className="section multi-text-wrapper">
<div className="multi-text">
  <div className="rich-text">
    <h2 className="center">Why should you choose Payyed?</h2>
    <p className="center">
      Here’s Top 4 reasons why using a Payyed account for manage your
      money.
    </p>
  </div>
  <div className="column-text">
    <div className="column-div">
      <div className="col-icon-div">
        <FaHandPointer />
      </div>
      <h3>Easy to use</h3>
      <p>
        Lisque persius interesset his et, in quot quidam persequeris
        vim, ad mea essent possim iriure.
      </p>
      <a href="#" className="btn-link">Learn more <FaChevronRight/></a>
    </div>
    <div className="column-div">
      <div className="col-icon-div">
        <FaShare />
      </div>
      <h3>
      Faster Payments</h3>
      <p>
      Persius interesset his et, in quot quidam persequeris vim, ad mea essent possim iriure.
      </p>
      <a href="#" className="btn-link">Learn more <FaChevronRight/></a>
    </div>
    <div className="column-div">
      <div className="col-icon-div">
        <FaDollarSign />
      </div>
      <h3>Lower Fees</h3>
      <p>
      Essent lisque persius interesset his et, in quot quidam persequeris vim, ad mea essent possim iriure.
      </p>
      <a href="#" className="btn-link">Learn more <FaChevronRight/></a>
    </div>
    <div className="column-div">
      <div className="col-icon-div">
        <FaLock />
      </div>
      <h3>100% secure</h3>
      <p>
      Quidam lisque persius interesset his et, in quot quidam persequeris vim, ad mea essent possim iriure.
      </p>
      <a href="#" className="btn-link">Learn more <FaChevronRight/></a>
    </div>
  </div>
</div>
</section>
</main>
    </>
  )
}

export default Multitext
