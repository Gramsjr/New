import { useRef, useState } from 'react'
import Icons from './assets/ntech portalimages/pngtree-file-upload-icon-png-image_4717174.jpg'

function Dash(){
  const fileInputRef = useRef(null);
  const [profilePic, setProfilePic] = useState(Icons);

  const handleEditClick = () =>{
    fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if(file){
      const imageUrl = URL.createObjectURL(file);
      setProfilePic(imageUrl)
    }
  }
  
    return(
        <>
        <div className="dash">
          <div className='rounded'>
            <img src={profilePic} alt="" srcset="" className='round'/>
            <input type="file" accept='image/*' ref={fileInputRef} style={{display:"none"}} onChange={handleFileChange} />
              <input type="button" value="Edit" className='edit' onClick={handleEditClick}/>
          </div>
          <h3 className='greetings'>HI, Nelson!</h3>

           <h4 className='pro'>
                 Program: IT <br />
                 Course: Web Development <br />
                 Duration: 6 months 
             </h4>
        </div>

        
        <div className="dashs">
          
              <span className='notification'>Notification</span>

               <div className="fnotify">
                 <h6 className='notify-text'>You've uploaded your payment receipt.</h6> 
               </div>

                <div className="fnotify">
                 <h6 className='notify-text'>You've completed a course purchase.</h6> 
               </div>

               <div className="fnotify">
                 <h6 className='notify-text'>You've recently updated your profile picture.</h6> 
               </div>


        </div>
       </>
        
    )
}
export default Dash


                {/* {/* 
              
              
                */}
            


                  {/* </div> */}