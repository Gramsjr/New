import data from './assets/ntech portalimages/data analysis.jpeg'
import Python from './assets/ntech portalimages/Image_fx (25).jpg'
import UI from './assets/ntech portalimages/UI UX.jpeg'
import web from './assets/ntech portalimages/unsplash_eYpcLDXHVb0(1).png'
import design from './assets/ntech portalimages/Image_fx (19).jpg'
import cyber from './assets/ntech portalimages/Image_fx (21).jpg'
import IT from './assets/ntech portalimages/Image_fx (22).jpg'
import AI from './assets/ntech portalimages/Image_fx (23).jpg'
import mobile from './assets/ntech portalimages/Image_fx (24).jpg'

function Courses(){
    return(
        <>
        <h5>Explore our Courses</h5>

        <div className="card">
            <img src={data} alt="" srcset=""  className='data'/>
            <h2>Data Analysis/Science</h2>
            <p>Learn Python, Pandas, Numpy, and Data <br /> visualization.
             <br /> <br />Duration: 6 Months 
            </p>
            <br />
           
            <span>#150,000</span> <button>Pay</button>
        </div>

        <div className="card">
            <img src={Python} alt="" srcset=""  className='python'/>
            <h2>Python</h2>
            <p> Master Python from fundamentals to <br /> application learning.
             <br /> <br />Duration: 6 Months 
            </p>
              <br />
           
            <span>#150,000</span> <button>Pay</button>
        </div>

          <div className="card">
         <img src={UI} alt="" srcset=""  className='python'/>
            <h2>UI/UX</h2>
            <p> Design beautiful and User-friendly <br /> interfaces.
             <br /> <br />Duration: 6 Months 
            </p>
              <br />
           
            <span>#150,000</span> <button>Pay</button>
        </div> 


        <div className="card">
            <img src={web} alt="" srcset=""  className='data'/>
            <h2>Web Development</h2>
            <p>Learn HTML,CSS, Javascript, React and <br /> Nodejs from scratch.
             <br /> <br />Duration: 6 Months 
            </p>
            <br />
           
            <span>#150,000</span> <button>Pay</button>
        </div>

        <div className="card">
            <img src={design} alt="" srcset=""  className='python'/>
            <h2>Graphics Design</h2>
            <p> Master Photoshop, CorelDraw and <br /> modern design principles.
             <br /> <br />Duration: 6 Months 
            </p>
              <br />
           
            <span>#150,000</span> <button>Pay</button>
        </div>

          <div className="card">
         <img src={cyber} alt="" srcset=""  className='python'/>
            <h2>Cyber Security</h2>
            <p> Build skills to safeguard systems and Data <br /> Covering.
             <br /> <br />Duration: 6 Months 
            </p>
              <br />
           
            <span>#150,000</span> <button>Pay</button>
        </div> 


        <div className="card">
            <img src={IT} alt="" srcset=""  className='data'/>
            <h2>IT Fundamentals</h2>
            <p>Learn Hardware basucs, Cloud, Computing <br /> Networking Fundamentals, Etc.
             <br /> <br />Duration: 6 Months 
            </p>
            <br />
           
            <span>#150,000</span> <button>Pay</button>
        </div>

        <div className="card">
            <img src={AI} alt="" srcset=""  className='python'/>
            <h2>AI</h2>
            <p> Explore core Artifical intelligence & <br /> Machine Learning from beginner to <br /> advanced.
             <br /> <br />Duration: 6 Months 
            </p>
              
            <span>#150,000</span> <button>Pay</button>
        </div>

          <div className="card">
         <img src={mobile} alt="" srcset=""  className='python'/>
            <h2>Mobile App Development</h2>
            <p>Build IOS and Mobile Apps with Reacts <br /> Native, Backend interogation with APIs, <br /> Etc.
             <br /> <br />Duration: 6 Months 
            </p>
 
            <span>#150,000</span> <button>Pay</button>
        </div> 
        </>
    )
}
export default Courses