import React from 'react'
import '../CSS/Page4.css'
const Page4 = () => {
    return (

        <div className="page4">
            <div className="leftgold">
                <img className='leftgold-img' src="/leftgold.avif" alt="" />
            </div>
            <div className="rightgold">
                <img src="/rightgold.avif" alt="" className="rightgold-img" />
            </div>
            <div className="page4-text">
                <img src="/gold.avif" alt="" />
                <h5>India’s Top Savings <br />
                    Program for Food Lovers</h5>
                <h4><span>⭐</span> GOLD BENEFITS <span>⭐</span> </h4>
            </div>
            <div className="page4-items">
             <div className="p4left">
                <div className="divA">
                    <img src="/freedelivery.avif" alt="" />
                </div>
                <div className="divB">
                    <h4>Free Delivery</h4>
                    <h5>At all restaurants within 7 km </h5>
                </div>
             </div>
             <div className="p4right">
                <div className="divC">
                    <img src="/bike.avif" alt="" />
                </div>
                <div className="divD">
                    <h4>Up to 30% extra off</h4>
                    <h5>At 20,000+ partner restaurants</h5>
                </div>
             </div>
            </div>
            <div className="rightgold2">
                <img src="/rightgold2.avif" alt="" className="rightgold-img2" />
            </div>
            <svg className='svg2' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
                <path fill="#ffffffff" fill-opacity="1"
                    d="M0,96L120,112C240,128,480,160,720,160C960,160,1200,128,1320,112L1440,96L1440,0L1320,0C1200,0,960,0,720,0C480,0,240,0,120,0L0,0Z"
                    transform="scale(1, -1) translate(0, -320)">
                </path>
            </svg>

        </div>

    )
}

export default Page4