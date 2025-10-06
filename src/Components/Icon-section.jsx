import React from 'react'
import { FaShareSquare } from "react-icons/fa";
import { FaCheckSquare } from "react-icons/fa";
import { FaUserFriends } from "react-icons/fa";
import { FaShoppingBag } from "react-icons/fa";
import { FaChevronRight } from 'react-icons/fa6';
const IconSection = () => {
  return (
    <>
     <main>
     <section className="section ">
    <div className="multi-text">
      <div className="rich-text">
        <h2 className="center">What can you do with Payyed?</h2>
        <p className="center">
        Lorem Ipsum is simply dummy text of the printing and typesetting industry.
        </p>
      </div>
      <div className="column-text">
        <div className="column-div">
        <div className="solutionIcon">
      <a href="#">  <FaShareSquare /></a>
        <h3>Send Money</h3>
        </div>
        </div>
        <div className="column-div">
        <div className="solutionIcon">
      <a href="#">  <FaCheckSquare /></a>
        <h3>Receive Money</h3>
        </div>
        </div>
        <div className="column-div">
        <div className="solutionIcon">
      <a href="#">  <FaUserFriends /></a>
        <h3>Pay a Friend</h3>
        </div>
        </div>
        <div className="column-div">
        <div className="solutionIcon">
      <a href="#">  <FaShoppingBag /></a>
        <h3>Online Shopping</h3>
        </div>
        </div>
      </div>
      <div className="anchor center">
      <a href="#">See more can you do <FaChevronRight /></a>
      </div>
    </div>
    </section>
     </main>
    </>
  )
}

export default IconSection