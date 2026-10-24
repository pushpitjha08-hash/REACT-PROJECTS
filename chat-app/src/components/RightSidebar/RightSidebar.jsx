import './RightSidebar.css'

import assets from '../../assets/assets' 



const RightSidebar = () => {
  return (
    <div className='rs'>
       <div className='rs-profile'>
         <img src={assets.profile_img} alt="" />
          <h3>Richard Stanford  </h3> 
          <p>Hey There, I am available  on Threads! Feel Free to chat!</p> 
       </div>
        <hr /> 
        < div className='rs-media'> 
        <p>Media </p> 
          <div>
            <img src={assets.pic1} alt="" /> 
            <img src={assets.pic2} alt="" />
            <img src={assets.pic3} alt="" />
            <img src={assets.pic4} alt="" />
            <img src={assets.pic1} alt="" />
            <img src={assets.pic2} alt="" /> 
            
          </div>
        </div>
           <button> Logout</button> 
    </div>
  )
}

export default RightSidebar
