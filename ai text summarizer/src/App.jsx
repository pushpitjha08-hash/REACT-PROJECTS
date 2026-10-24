import { useState, useEffect } from 'react'
import './App.css' 

function App() {
const [text,setText] = useState(false);
const [summary,setSummary]=useState("");
 const [loading,setLoading]=useState(true); 
 const [error,setError]=useState("");
 const [aiReady,setaiReady]=useState(false);

 useEffect(()=>{
 

  const checkReady= setInterval(() =>{
        
    if(
      window.puter &&
      window.puter.ai &&
      typeof window.puter.ai.chat=== "function" 

    ){
      setaiReady(true);
      clearInterval(checkReady) 
    }
  })
     return () => clearInterval(checkReady);
 },[ ])

 const summarizeText = async () => { 
      setLoading(true); //start loading 
  

     try{
      const response= await window.puter.ai.chat(`Please summarize this : ${text}`); 
      setSummary(response.message?.content || "No summary returned") 

    } catch(err){
       setError(err.message || "something went wrong");
      
    } finally{
      setLoading(false); //stop loading

    } 
 } 

 return(

  <div className='min-h-screen bg-gradient-to-br from-rose-900
  via-slate-960 to-purple-800 flex flex-col items-center 
  justify-center p-3 gap-6 '>  
    
    <h1 className='text-6xl sm:text-8xl bg-gradient-to-r 
    from-yellow-500 via-red-950 to-indigo-500 bg-clip-text 
    text-transparent text-center'> AI Text Summarizer  </h1> 


    <div className={`px-4 py-2 rounded-full text-sm ${ aiReady  
      ? "bg-green-500/20 text-green-300 border border-green-500/30" 
      : "bg-yellow-500/20 text-yellow-300 border border-yellow-500/30"
    }`}> 

    {aiReady ? " What's the agenda today? " : "Waiting for AI..."} 

    </div>
    <div className='w-full max-w-2xl bg-gradient-to-r from-gray-500 to-blue-600 rounded-3xl'>
      
      <textarea className='w-full h-40 p-4 bg-gray-700/80' 
      placeholder='Type your article here..' 
      onChange={(e) =>setText(e.target.value)}
      disabled={!aiReady} 
      > </textarea>  

      <button onClick={summarizeText} className='mt-4 px-6 py-3 bg-gradient-to-r  
      from-rose-500 to-purple-500 rounded-2xl disabled:cursor-not-allowed' 
     >
        {
          loading  
          ? (
            <div>
              <div className='animate-spin-4 w-4 h-4 border-white/30 rounded-full'></div>
            </div> 
          ) 
          : (
            "Summarize" 
          )
        }

      </button>
        <div className='mt-4 space-y-6'>
       {summary && 
       <div className="text-white">
        {summary}
        </div>} 


        {error &&
        <div className='bg-red-100 text-red-700 '>
          {error}
          </div>
        }

        </div>

       
  
    </div> 
        
    
    </div> 

  
    );
  
  } 


export default App 
