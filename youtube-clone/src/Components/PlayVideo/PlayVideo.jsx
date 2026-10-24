import React from 'react';
import './PlayVideo.css';
import video1 from '../../assets/video.mp4';
import like from '../../assets/like.png'
import dislike from '../../assets/dislike.png'
import share  from '../../assets/share.png'
import save from '../../assets/save.png'
import jack from '../../assets/jack.png' 
import user_profile from '../../assets/user_profile.jpg'

 const PlayVideo=() =>{ 
    return (
    <div className='play-video'>
        <video src={video1} controls autoPlay muted></video>  
        <h3>  Natural Beauty in AI ERA with Vihaan! </h3>

        <div className='play-video-info'>
            <p> 1525 views &bull ; 2yrs ago</p>
         <div>
         <span> <img src={like} alt=''/>11234</span>
         <span> <img src={dislike} alt=''/>2</span>
         <span> <img src={share} alt=''/>Share</span>
         <span> <img src={save} alt=''/>Save</span>
         </div>
        </div>

        <hr /> 
        <div className='publisher'>
            <img src={jack} alt="" /> 
         <div> 
            <p>LEARN CODING BY SAGAR!!</p>
            <span>1M Subscribers</span> 
         </div>
         <button>Subscribe Now!</button> 
        </div>

         <div className="vid-description">
            <p>Best channel to learn from industry experts!</p>
            
            <hr />
            <h4>180 Comments</h4>
            <div className="comment">
                <img src={user_profile} />
              <div>
               <p> A global network of computer providing a lot of information<span>7 days ago</span></p> 
               <div className="comment-action">
                <img src={like} />
                <span>235</span>
                <img src={dislike} /> 
               </div>
              </div>

            </div>

            <div className="comment">
                <img src={user_profile} />
              <div>
               <p> A global network of experts, loved it!<span>1 day ago</span></p> 
               <div className="comment-action">
                <img src={like} />
                <span>2345</span>
                <img src={dislike} /> 
               </div>
              </div>

            </div>

            <div className="comment">
                <img src={user_profile} alt="" />
              <div>
               <p> A global network of scope in topics!<span>5days ago</span></p> 
               <div className="comment-action">
                <img src={like} alt="" />
                <span>25</span>
                <img src={dislike} alt="" /> 
               </div>
              </div>

            </div>

            <div className="comment">
                <img src={user_profile} />
              <div>
               <p> A masterclass indeed!!<span>15 months ago </span></p> 
               <div className="comment-action">
                <img src={like} alt="" />
                <span>25</span>
                <img src={dislike} alt="" /> 
               </div>
              </div>

            </div>


         </div>


    </div> 
    );
 }

 export default PlayVideo;
