import SyntaxHighlighter from "react-syntax-highlighter";
import { nightOwl } from "react-syntax-highlighter/dist/esm/styles/hljs"; 





const features =[
    {
        title: "AI code completion",
    description: "Intelligent code suggestions for you in real-time chat mode ", 
   


    },
     {
        title: "Smart Debugging",
    description: "Personalised Debugging sessions for your team",
   


    },

     {
        title: "Automatic testing",
    description: "Intelligent code testing for your workflow ",
   


    },



]; 



export default function Features (){
    return (
    <section id="features" className="py-16 sm:py-20 px-10 sm:px-6 lg:px-8  relative ">
        <div className="max-w-6xl mx-auto"> 
            <div className="text-center gap-20 mb-12 sm:mb-16 lg:mb-20">
                <h2 className="text-5xl sm:text-4xl md:text-5xl lg:text-4xl font-bold"> 
               <span className="bg-gradient-to-b from-white to-gray-300 bg-clip-text text-transparent ">
                Your complete development </span> 
               <br />
               <span className="bg-gradient-to-b from-blue-300 to-gray-300 mt-10  ">Workflow</span>

                </h2>
            </div>
            <div className="space-y-16 sm:space-y-20 lg:space-y-24"> 
                {features.map((feature, key) => (
                    <div key={key} 
                    className={`flex flex-col lg:flex-grow items-center gap-8  sm:gap-12`}>
                     {/*Code section */}

                         <div className="flex-1 w-full"> 
                          <div 
                     className=" relative bg-gray-900/50 backdrop-blur-sm group-hover:border-blue-600/50
                        rounded-lg p-6 sm:p-8 lg:p-10 flex 
                         flex-col sm:flex-row items-center gap-6 sm:gap-8 lg:gap-10"> 

                     {/*IDE Interface */}  

                            <div className="bg-gray-950 rounded-lg p-3 sm:p-4 ">
                            <div className="flex items-center space-x-1 sm:space-x-2 mb-4 ">
                            <div className="flex items-center space-x-1 sm:space-x-2 ">
                                <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-red-500 " />
                              <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-yellow-500 " />
                              <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-green-500 " /> 

                                </div>
                                 <span className="text-green-800  ml-2 sm:ml-4 text-xs ">
                                    {feature.title} 
                                    </span> 
                                    </div> 

                            <div>
                                 <SyntaxHighlighter 
                                  language="javascript"
                                  style={nightOwl} 
                                  customStyle={{margin:0 , borderRadius:"8px", 
                                  fontSize: "30 px", lineHeight:"1.4", height: "100%" }}
                                  wrapLines="true"
                                  >  
                                  {feature.description} 

                                </SyntaxHighlighter>
                             </div>
                             
                            </div> 

                         </div>
                        <div>
                         
                         
                       </div>
               
                       </div> 
                       </div> 
                ))} 
        </div>
        </div> 

    </section>
    ) 
}