import React from 'react'
import './Sidebar.css'
import home from '../../assets/home.png'
import game_icon from '../../assets/game_icon.png' 
import automobiles from '../../assets/automobiles.png'
import sports from '../../assets/sports.png'
import entertainment from '../../assets/entertainment.png'
import tech from '../../assets/tech.png'
import music from '../../assets/music.png'
import blogs  from '../../assets/blogs.png'
import jack from '../../assets/jack.png'
import simon from '../../assets/simon.png'
import tom from '../../assets/tom.png'
import megan from '../../assets/megan.png'
import cameron from '../../assets/cameron.png'
import news from '../../assets/news.png'

const Sidebar = ({sidebar,category,setCategory}) => { 
return (
<div className={`sidebar ${sidebar?"":"small-sidebar"}`}>  
  <div className='shortcut-links'>
       
        
       

        <div className={`side-link ${category==0?"active":""}`}   > 
            <img src={home} alt='' /><p>Home</p> 
        </div>

        <div className={`side-link ${category==20?"active":""}`} > 
            <img src={game_icon} alt='' /><p>Gaming</p> 
        </div>

        <div className={`side-link ${category==2?"active":""}`} > 
            <img src={automobiles} alt='' /><p>Automobiles</p> 
        </div>

        <div className={`side-link ${category==17?"active":""}`}  > 
            <img src={sports} alt='' /><p>Sports</p> 
        </div>
        <div className={`side-link ${category==24?"active":""}`}   > 
            <img src={entertainment} alt='' /><p>Entertainment</p> 
        </div>
        <div className={`side-link ${category==28?"active":""}`}  > 
            <img src={tech} alt='' /><p>Tech and the world Of AI Dominance</p> 
        </div>
        <div className={`side-link ${category==10?"active":""}`}  > 
            <img src={music} alt='' /><p>Music</p> 
        </div>
        <div className={`side-link ${category==19?"active":""}`}  > 
            <img src={blogs} alt='' /><p>Travel and events</p> 
        </div>
        <div className={`side-link ${category==25?"active":""}`} > 
            <img src={news} alt='' /><p>News and Politics</p> 
        </div>
        <hr />
        <div> 
     <div className="subscribed-list">
            <h3>Subscriptions</h3>
            
         <div className='side-link'> 
            <img src={simon} alt='' /><p>MrBeast</p> 
         </div>
         <div className='side-link'> 
            <img src={tom} alt='' /><p>Justin Bieber</p> 
         </div>
         <div className='side-link'> 
            <img src={megan} alt='' /><p>5-Minute Crafts</p> 
         </div>
         <div className='side-link'> 
            <img src={cameron} alt='' /><p>Nas Daily</p> 
         </div>
          </div>
        </div>
    </div>

    </div>
  )

   
} 
export default Sidebar 
    