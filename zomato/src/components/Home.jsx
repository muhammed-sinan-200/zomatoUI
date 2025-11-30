import React from 'react'
import '../CSS/Home.css'
import 'bootstrap/dist/css/bootstrap.min.css';
const Home = () => {
  return (
    <div>
      <div className="page1">
        <video autoPlay muted loop> <source src='/intro-ved.mp4' type='video/mp4' /></video>
      </div>
      <div className="page1-text">
        <img src="/zomatologo.avif" alt="logo" className='logo' />
        <h1>India's #1 <br />food delivery app</h1>
        <p>Experience fast & easy online ordering <br /> on the Zomato app</p>
        <div className="downloadapp">
          <a href="https://link.zomato.com/xqzv/iwz6g6kg" target='_blank' >
            <div><img src="gplay.avif" alt="" className='gplay' /></div>
          </a>
          <a href="https://link.zomato.com/xqzv/xigpfha6" target='_blank' >
            <div><img src="appstore.avif" alt="" className='appstore' /></div>
          </a>

        </div>
        <div href="#Page2" className="scrolldiv">
          <div className="scroll text-white">Scroll down<i className="fa fa-chevron-down"></i></div>
        </div>
      </div>


    </div>
  )
}

export default Home