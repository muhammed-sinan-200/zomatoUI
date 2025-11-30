import React from 'react'
import '../CSS/Page5.css'
const Page5 = () => {
    return (
        <div>
            <div className="page5">
                <div className="page5-logo">
                    <img src="/eternal.avif" alt="" />
                </div>
                <div className="page5-content">
                    <div className="sub-heading1"></div>
                    <div className="sub-heading2"><h3> POWERING INDIA’S <br /> CHANGING LIFESTYLES</h3></div>
                    <div className="sub-heading3"></div>
                </div>
                <div className="page5-cards">
                    <div className="zomatoDiv">
                        <div className="zomato-icon">
                            <img src="/zomatoIcon.avif" alt="" className="zomato-icon-img" />
                        </div>
                        <div className="cards-details">
                            <h4>zomato</h4>
                            <p>Get the app now to start <br /> ordering your favorite <br /> dishes! <br /> <br /> Check it out <span style={{ color: '#f63b3b', fontSize: '10px' }}>▶</span></p>
                        </div>
                    </div>
                    <div className="blinkitDiv">
                        <div className="zomato-icon">
                            <img src="/blinkitIcon.avif" alt="" className="zomato-icon-img" />
                        </div>
                        <div className="cards-details">
                            <h4>blinkit</h4>
                            <p>Choose from 10,000+ <br /> products & get them <br /> delivered in minutes <br />
                                <br /> Check it out <span style={{ color: '#f63b3b', fontSize: '10px' }}>▶</span></p>
                        </div>
                    </div>
                    <div className="districtDiv">
                        <div className="zomato-icon">
                            <img src="/districtIcon.avif" alt="" className="zomato-icon-img" />
                        </div>
                        <div className="cards-details">
                            <h4>district</h4>
                            <p>The best of events, <br /> movies, dining, and <br /> everything you love! <br />
                                <br /> Check it out <span style={{ color: '#f63b3b', fontSize: '10px' }}>▶</span></p>
                        </div>
                    </div>
                    <div className="hyperDiv">
                        <div className="zomato-icon">
                            <img src="/hyperIcon.avif" alt="" className="zomato-icon-img" />
                        </div>
                        <div className="cards-details">
                            <h4>hyperpure</h4>
                            <p>Offering complete supply <br /> chain solution for your <br /> restaurant <br />
                                <br /> Check it out <span style={{ color: '#f63b3b', fontSize: '10px' }}>▶</span></p>
                        </div>
                    </div>
                </div>
                <div className="page5-lastDiv">
                    <div className="mobile-container">
                        <div className="p5-laDiv1">
                            <h1>
                                Download the app now!
                            </h1>
                            <h4>Experience the seamless online ordering <br />
                                only on Zomato app </h4>
                            <div className="downloadapp">
                                <a href="https://link.zomato.com/xqzv/iwz6g6kg" target='_blank' >
                                    <div><img src="gplay.avif" alt="" className='gplay' /></div>
                                </a>
                                <a href="https://link.zomato.com/xqzv/xigpfha6" target='_blank' >
                                    <div><img src="appstore.avif" alt="" className='appstore' /></div>
                                </a>

                            </div>
                        </div>
                        <div className="p5-laDiv2">
                            <img src="/p5-mobile.avif" alt=""  className='p5-mobile'/>
                           
                            <div className="qr-div">
                                <h4>Scan the QR code to <br /> download the app</h4>
                                <img src="/p5qr.avif" alt="" className='p5-qr' />

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Page5