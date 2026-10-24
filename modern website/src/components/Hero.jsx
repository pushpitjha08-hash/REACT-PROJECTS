import { ArrowRight, ChevronDown,  Play,  Sparkles } from "lucide-react";
import { useEffect } from "react";
import { useState } from "react"
import SyntaxHighlighter from "react-syntax-highlighter";
import { nightOwl } from "react-syntax-highlighter/dist/esm/styles/prism";  

export default function Hero(){
      const [mousePosition, setMousePosition] =useState ({x:0, y:0});
      const [activeTab, setActiveTab]  = useState("App.jsx");  

      const codeExamples = {
        "App.jsx": `import {useState, useEffect} from "react";
    import {CodeFlow} from "@codeflow/ai";

     function App() {
     const [code, setCode]= useState("");
     
     const handleAICompletion = async() =>{
        const suggestion - await CodeFlow.complete(code);
        setCode(suggestion);
}; 

return(
<div className="app">
       <CodeEditor 
       onChange ={setCode}
        onAI={handleAICompletion}
        />
</div> 
        )  
        
        };`,

        "Hero.jsx": `import {useState, useEffect} from "react";
    import {CodeFlow} from "@codeflow/ai";

    export default function Hero() {
    return(
    <nav className="navbar">
      <div className=" nav-div">
       
      <section className="hero">
        <h1 className="text-4xl font-bold>
          {isTyping ? "Ai-powered development" : "Loading..."} 
        </h1>
        <button onClick={handleAISuggestion}>
           Get AI Suggestion 
           </button>
);

}`,
        "Navbar.jsx": `import {useState, useEffect} from "react";
    import {CodeFlow} from "@codeflow/ai";

    export default function Navbar() {
       const [isOpen, setIsOpen]= useState(false);

       const handleSearch =async() =>{
        const results =await CodeFlow.search(searchQuery);
        return results;
};

return(
<h2>Codeflow Ai </h2>
);


    }`,
      };

      const floatingCards= {
        "App.jsx": { 
          bgcolor:"bg-blue-500/20",
          iconColor:"text-blue-400",
          textColor:"text-blue-200",
          contentColor:"text-blue-300",
          
          title:"Smart Completion",
          content:"AI-powered code suggestions in real-time!"

        },
          "Hero.jsx":{
            bgcolor:"bg-purple-500/20",
          iconColor:"text-purple-400",
          textColor:"text-purple-200",
          contentColor:"text-purple-300",
          
          title:"Smart Animation",
          content:"prefer dyanmic typing !"
          } ,

          "Navbar.jsx":{
            bgcolor:"bg-emerald-500/20",
          iconColor:"text-emerald-400",
          textColor:"text-emerald-200",
          contentColor:"text-emerald-300",
          title:"Smart Navigation",
          content:"smooth navigation across your project!"
          } 

      };

       useEffect(() =>{
          function handleMouseMove(e){
             setMousePosition({ x:e.clientX , y:e.clientY})   

          }
            window.addEventListener("mousemove", handleMouseMove);  

            return () => window.removeEventListener("mousemove", handleMouseMove); 
       }, []); 

    return (  
           
           <section  className="relative min-h-screen flex items-center 
        justify-center pt-16 sm:pt-20 px-4 sm:px-6 lg:px-8 overflow-hidden ">
          
          <div className=" absolute inset-0 opacity-10" style={{
 background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px , 
     rgba(59, 246, 65, 0.97),transparent 40% )`  }} /> 
             
             <div className="absolute top-20 left-4 sm:left-10 w-48 sm:w-72 h-4 " />
              <div className="absolute bottom-20 right-4 sm:w-96 h-64 sm:right-10 w-64" />  



        <div className="max-w-7xl mx-aoto relative-w-full text-center">  
        <div className=" max-w-7xl mx-auto flex flex-col lg:grid items-center relative  ">
                <div className="inline-flex items-center space-x-3 px-3 sm:px-4 py-2 bg-blue-500/10 rounded-full ">
                      <Sparkles className="w-4 h-4 text-blue-400 left-4 right-6 items-center"/>  
                      <span> NEW ERA OF CODEFLOW AI </span>  
                </div> 
                   
                   
        </div>  

                      <h1 className="text:5xl flex flex-col justify-between items-center gap-5 mt-3 mb-7 mt-5 font-semibold ">
                       <span className="text-green-500 sm:text-base ">BUILD FASTER </span>   
                       <span className="text-blue-400  sm:text-base"> SHIP CODE FASTER </span>  
                       <span className="text-yellow-500 sm:text-base">WITH CODEFLOW AI </span>   
                      </h1>
                      

                  <div className="flex-col sm:flex-row items-center jusitfy-between  gap-3 mb-8 lg:justify-start ">
                      <button className="flex items-center justify-center mt-4 mb-5 bg-gradient-to-b from-blue-700 rounded-lg font-semibold">  
                          <span> Start coding for Free</span>
                          <ArrowRight className="w-4 h-6 sm:w-10 sm:h-5 mr-6  group-hover:translate-x-1  "/>  
                        </button>

                       <button className="w-full sm:w-auto sm:px-8  rounded-xl backdrop-blur-sm "> 
                  <div>
                            <Play className="fill-white"/>  
                  </div>
                           <span>Watch Demo </span> 
                        </button>
                  </div>
              </div> 
                  <div className="relative order-2 w-full"> 
                  <div  className="relative bg-white/5 backdrop-blur-xl rounded-xl">
                   

                  <div className="bg-gradient-to-br from-gray-900/20 to-gray-800/20 backdrop-blur-sm rounded-lg border-white/5"> 
                     
                     
           {/* IDE HEADER SECTION */}
                         <div className="flex items-center justify-content px-3 sm:px-3 sm:py-6  ">
                            <div className="flex items-center space-x-1 sm:space-x-2"> 
                              <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-red-500 " />
                              <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-yellow-500 " />
                              <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-green-500 " /> 

                            </div>
                             <span className="text-xs md:text-2xl text-gray-100 bg-red/5" > 
                               CodeFlow AI  
                             </span> 

                         </div>
                           <ChevronDown className="w-3 h-3 sm:w-4 sm:h-3 text-gray-400" />  
                    </div>
                       <div className="p-3 sm:p-4 relative h-full " > 

              {/* File tabs section  */} 

                            <div className=" flex space-x-1 sm:space-x-2 mb-3 sm:mb-3">

                          <button onClick={() => setActiveTab("App.jsx")} 
                          
                          className= {` px-3 py-2 backdrop-blur-sm tex-xs border ${activeTab ==="App.jsx" 
                          ? "bg-blue-500/30 text-white border-blue-400/20"
                          : "bg-white/5 text-gray-700 border-white/10 hover:bg-white/10"}  
                           transition-all duration-200 whitespace-nowrap`}>
                           App.jsx
                          </button> 

                          <button onClick={() => setActiveTab("Hero.jsx")}
                          
                          className={`px-3 py-2 backdrop-blur-sm tex-xs border ${activeTab ==="Hero.jsx" 
                          ? "bg-blue-500/30 text-white border-blue-400/20"
                          : "bg-white/5 text-gray-700 border-white/10 hover:bg-white/10"}  
                           transition-all duration-200 whitespace-nowrap
                            `}> 
                            Hero.jsx
                          </button> 

                          <button
                           onClick={() => setActiveTab("Navbar.jsx")} 
                           
                          className={`
                            px-3 py-2 backdrop-blur-sm tex-xs border ${activeTab ==="Navbar.jsx" 
                          ? "bg-blue-500/30 text-white border-blue-400/20"
                          : "bg-white/5 text-gray-700 border-white/10 hover:bg-white/10"}  
                           transition-all duration-200 whitespace-nowrap`}> 
                            Navbar.jsx
                          </button> 

                           </div>


                  {/* Code content */} 

                                 <div className="relative overflow-hidden flex-grow">
                                <SyntaxHighlighter 
                                  language="javascript"
                                  style={nightOwl} 
                                  customStyle={{margin:0 , borderRadius:"8px", 
                                  fontSize: "11px", lineHeight:"1.4", height: "100%" }}> 
                                    {codeExamples[activeTab]} 

                                </SyntaxHighlighter>
                                 </div>
                                 </div>
                                </div>

                             
                  {/* FLOATING CARD  SECTION */}
   <div
  className={`
    absolute
    bottom-4
    right-4
    w-72
    p-4
    rounded-xl
    border
    border-white/10
    backdrop-blur-md
    shadow-xl
    ${floatingCards[activeTab].bgcolor}
  `}
      >
  {/* Icon + Title */}
  <div className="flex items-center mb-2 space-x-2">
    <div
      className={`font-bold ${floatingCards[activeTab].iconColor}`}
    >
      {floatingCards[activeTab].icon}
    </div>

    <h3
      className={`font-semibold ${floatingCards[activeTab].textColor}`}
    >
      {floatingCards[activeTab].title}
    </h3>  
  </div>

  {/* Description */}
  <p
    className={`text-sm ${floatingCards[activeTab].contentColor}`}
  >
    {floatingCards[activeTab].content}
     </p>
       </div>
      </div> 
        

            
     </section> 
    )
}