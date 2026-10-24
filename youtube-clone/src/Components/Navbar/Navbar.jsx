import React from 'react'
import './Navbar.css'
import  menu_icon from '../../assets/menu.png' 
import logo from '../../assets/logo.png'
import search from '../../assets/search.png' 
import upload from '../../assets/upload.png' 
import notification from '../../assets/notification.png'
import more from '../../assets/more.png'
import profile  from '../../assets/jack.png' 



const Navbar = ({ setSidebar }) => { 
  return ( 
    <nav className='flex-div'> 
      <div className='nav-left flex-div'>

      <img className='menu-icon'  onClick={()=> setSidebar(prev=>!prev)}  src={menu_icon} alt=''  />

      <img className='logo' src={logo} alt=''  /> 


      </div>
      <div className='nav-middle flex-div'>
        <input type='text' placeholder='Search' /> 
        <img src={search} alt='search-icon' />
      </div>
      <div className='nav-right flex-div'>
        <img src={upload} alt='upload-icon' />
        <img src={notification} alt='notification-icon' />
        <img src={more} alt='more-icon' />
        <img src={profile} alt='profile-icon' />
      </div>
    </nav>
  );
};

export default Navbar; 

