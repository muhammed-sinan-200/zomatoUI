import React from 'react'
import '../CSS/Page2.css'
const Page2 = () => {
  return (
    <div>
      <div className="page2" id='Page2'>
        <div className="leftdiv">
          <img src="/burger1.avif" alt="" id='burger1' />
        </div>
        <div className="centerdiv">
          <div className="page2-text">
            <h1>Better food for <br />more people</h1><br />
            <p>For over a decade, we’ve enabled our <br /> customers to discover new tastes, <br /> delivered right to their doorstep</p>
          </div>
        </div>
        <div className="rightdiv">
          <img className='img1' id='momos1' src="/momos1.avif" alt="" />
          <div className="rightdiv2"><img className='img2' id='pizzaSlize1' src="/pizzaslice.avif" alt="" /></div>
        </div>

      </div>
      <div className="page2foot">
        <div className="page2-items">
          <div className="item1"><h3>3,00,000+</h3><h5>restaurants</h5> </div><img className='item-img' src="/item1.webp" alt="" />
          <div className="item2"><h3>800+ </h3><h5>cities</h5></div><img className='item-img2' src="/item2.avif" alt="" />
          <div className="item3"><h3>3 billion+</h3> <h5>orders delivered</h5></div><img className='item-img' src="/item3.avif" alt="" />
        </div>
      </div>
    </div>
  )
}

export default Page2