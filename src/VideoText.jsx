import React from 'react'
import { FaCheck } from "react-icons/fa";
import { FaPlay } from "react-icons/fa";
function VideoText() {
  return (
    <>
    <div className='section video-section'>
    <main>
        <div className="video-wrapper">
      <div className="videotext-img">
        <a href="#">
        <img src='src/images/video-img.png' alt="image" />
        <div className="vedio-play-btn">
        <span><FaPlay /></span>
        </div>
        </a>
      </div>
      <div className="video-text-side">
        <h2>How does it work?</h2>
        <p>Quidam lisque persius interesset his et, in quot quidam persequeris essent possim iriure. Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
        <ul>
            <li> <FaCheck /> Sign Up Account</li>
            <li> <FaCheck /> Receive & Send Payments from worldwide</li>
            <li className='big-svg'>  <FaCheck /> Your funds will be transferred to your local bank account</li>
        </ul>

        <a className='secondary-btn' href="#">Open a Free Account</a>
      </div>
    </div>
    </main>
    </div>
    </>
  )
}

export default VideoText