import img from './assets/ntech portalimages/Ntech.png'

function Hero(){
    return(
     <>
      <div className='bigg'>
        <h1 className="hero-title">
            Build Your Tech career <br /> with N-Tech
        </h1>
        <h4 className="hero-subtitle">Your pathway to becoming a skilled, confident tech professional. Affordable, <br /> flexible courses designed to help you grow.</h4>
     </div>

        <div className="hero-title"> 
           <img src={img} alt="" srcset=""  className='Image'/>
        </div>
   </>
    )
}
export default Hero