import React, { useEffect } from "react";
import './Feed.css';
import thumbnail1 from '../../assets/thumbnail1.png'
import thumbnail2 from '../../assets/thumbnail2.png'
import thumbnail3 from '../../assets/thumbnail3.png'
import thumbnail4 from '../../assets/thumbnail4.png'
import thumbnail5 from '../../assets/thumbnail5.png'
import thumbnail6  from '../../assets/thumbnail6.png'
import {useState} from 'react'; 
import thumbnail7  from '../../assets/thumbnail7.png'
import thumbnail8 from '../../assets/thumbnail8.png'
import {Link} from 'react-router-dom'




const Feed = ({category}) => {

    const [data,setData]=useState([]);

    const fetchData = async () => {
        const videoList_url = ` https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&maxResults=50&regionCode=US&videoCategoryId=${category}&key=${API_KEY} `
        await fetch(videoList_url).then(response=>response.json()).then(data=>setData(data.items))  
    } 

    useEffect(()=>{ 
        fetchData();
    },[category])  


    return (
    <div className='feed'> 

        <Link to={`/video/20/234`} className='card'>
        <img src={thumbnail1} alt='' />
        <h2>Happy Journey To Andaman and Nicobar!</h2>
        <h3>Wonders of world and beyond</h3>
        <p>15k views; 2 days ago</p>
        </Link>

        <div className='card'>
        <img src={thumbnail2} alt='' />
        <h2>Hidden secrets of America! Come and explore!</h2>
        <h3>JENNY AND MIKE</h3>
        <p>15k views; 2 days ago</p>
        </div>


        <div className='card'>
        <img src={thumbnail3} alt='' />
        <h2>Shopping with Anya !</h2>
        <h3>@DELHI UNFLITERED!</h3>
        <p>15k views; 2 days ago</p>
        </div>


        <div className='card'>
        <img src={thumbnail4} alt='' />
        <h2>Best Channel to love and feel Pristine Beauty!! !</h2>
        <h3>@Myra Vlogs Tashkent</h3>
        <p>15k views; 2 days ago</p>
        </div>

        <div className='card'>
        <img src={thumbnail5} alt='' />
        <h2>Best Channel to learn coding !</h2>
        <h3>CODING REDEFINED WITH MIKE</h3>
        <p>15k views; 2 days ago</p>
        </div>


       <div className='card'>
        <img src={thumbnail6} alt='' />
        <h2>CAR SALES IN GURGAON!!!</h2>
        <h3>@LUXURY LIVING IN LOS ANGELES</h3>
        <p>15k views; 2 days ago</p>
        </div>

        <div className='card'>
        <img src={thumbnail7} alt='' />
        <h2>CAMPUS TOUR AND CAREERS BEYOND!!!</h2>
        <h3>@DCU OFFICIAL</h3>
        <p>15k views; 2 days ago</p>
        </div>


        <div className='card'>
        <img src={thumbnail8} alt='' />
        <h2>Racing cars Vlog !</h2>
        <h3>@Nitro Nation  </h3>
        <p>15k views; 2 days ago</p>
        </div>

        
        

            
            
            
    </div> 
        
    );
};

export default Feed;
