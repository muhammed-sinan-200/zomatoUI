import React from 'react'
import '../CSS/Page3.css'
const Page3 = () => {
  return (

    <div className="page3">
      <div className="page3-content">
        <div className="page3-text">
          <h1>What’s waiting for you <br />
            on the app?</h1>
          <h5>Our app is packed with features that <br /> enable you to experience food <br /> delivery like never before</h5>
        </div>
      </div>
      <div className="mob-mainDiv">
        <div className="main1">
          <div className="main1-items app1">
            <img src="/app-icon1.avif" alt="" /><p>Healthy</p>
          </div>
          <div className="main1-items app2">
            <img src="/app-icon2.avif" alt="" /><p>Veg Mode</p>
          </div>
          <div className="main1-items app3">
            <img src="/app-icon3.avif" alt="" /><p>Plan a party</p>
          </div>
          <div className="main1-items app4">
            <img src="/app-icon4.avif" alt="" /><p>Gift cards</p>
          </div>
        </div>
        <div className="main2">
          <div className="mobile-icon">
            <img className='display' src="/mobile-icon.avif" alt="mob" />
            <div className="mobile-sub-icon">
              <img className='calender' src="/app-icon5.avif" alt="" /><p>Schedule <br />your order</p>

            </div>
          </div>
        </div>
        <div className="main3">
          <div className="main3-items">
            <img src="/app-icon6.avif" alt="" /><p>Gourmet</p>
          </div>
          <div className="main3-items">
            <img src="/app-icon7.avif" alt="" /><p>Offers</p>
          </div>
          <div className="main3-items">
            <img src="/app-icon8.avif" alt="" /><p>Food on Train</p>
          </div>
          <div className="main3-items">
            <img src="/app-icon9.avif" alt="" /><p>Collections</p>
          </div>
        </div>
      </div>
      {/* <div className="white-gradient">
        
      </div> */}
      <svg className='svg1' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
      
        <path fill="#ffffffff" fill-opacity="1" d="M0,96L120,112C240,128,480,160,720,160C960,160,1200,128,1320,112L1440,96L1440,0L1320,0C1200,0,960,0,720,0C480,0,240,0,120,0L0,0Z"></path>
      </svg>

    </div>

  )
}

export default Page3