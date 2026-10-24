import { Star } from 'lucide-react';

const plans= [
    {
        name:"Starter",
        price:"$29.67",
        description:[
            "Must buy for students and small teams",
            "Up to 5 people",
            "10GB storage",
            "Free trial of mobile version",
            "Basic analytics",
            "Email support",
            "API key access for 6 months"

        ],
        
        mostPopular:false,
    } ,
    {
      
        name:"Premium",
        price:"$109.67",
        description:[
            "Best suited for startups",
            "Up to 40 people can work collectively", 
            "100GB storage",
            "Free trial of mobile version",
            "Advanced analytics",
            "Email support along with official recognition",
            "API key access for 6 months",
        ],
         mostPopular:true,
            
    } ,

    {
        name:"Professional",
        price:"$509.67",
        description:[
            "Best suited for large organisations",
            "Unlimited Usage", 
            "1TB storage",
            "Full mobile version provided",
            "Advanced analytics",
            "Free usage of our  beta programme ", 
            "API key access for 12 months", 
        ],
         
    },
]; 

export default function Pricing(){
    return (
        <section id="pricing" className="py-16 sm:py-20 px-10 sm:px-10 relative">

            <div className="max-w-6xl mx-auto"> 
            <div className="text-center gap-20 mb-12 sm:mb-16 lg:mb-20">
                <h2 className="text-5xl sm:text-4xl md:text-5xl lg:text-4xl font-bold"> 
               <span className="bg-gradient-to-b from-white to-gray-300 bg-clip-text text-transparent ">
                Simple, Transparent </span> 
               <br />
               <span className="bg-gradient-to-b from-blue-300 to-gray-300 mt-10 mb-6 ">
                Pricing Plans </span> 

                </h2>
                <p className="text-gray-400 text-base text-xl mt-10 ">
                 Choose the plan that fits your needs, all plans include a <strong>14-day free trial!</strong>
                </p> 
            </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                {plans.map((plan, key) => (
                    <div
                        key={key}
                        className={`relative bg-slate-900/50 backdrop-blur-sm rounded-xl sm:rounded-2xl p-6 sm:p-8 overflow-visible group flex flex-col ${
                            plan.mostPopular
                                ? 'border border-blue-500 shadow-2xl shadow-blue-500/20'
                                : 'border border-slate-800 hover:border-slate-700'
                        }`}
                    >
                        {plan.mostPopular && (
                            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                                <div className="flex items-center space-x-1 px-3 sm:px-4 py-1.5 bg-gradient-to-b from-blue-500 to-blue-600 text-white text-sm font-medium rounded-full shadow-lg shadow-blue-500/30">
                                    <Star className="h-4 w-4 fill-current" />
                                    <span>Most Popular</span>
                                </div>
                            </div>
                        )}

                        <div className="mb-6">
                            <h3 className="text-2xl font-bold text-white">{plan.name}</h3>
                            <div className="mt-4 flex items-end gap-2">
                                <span className="text-4xl font-bold text-white">{plan.price}</span>
                                <span className="text-gray-400">/month</span>
                            </div>
                            <p className="mt-4 text-gray-400">{plan.description[0]}</p>
                        </div>

                        <ul className="space-y-3 text-sm text-gray-200 mb-6">
                            {plan.description.slice(1).map((item, index) => (
                                <li key={index} className="flex items-start gap-2">
                                    <span className="mt-1 h-2 w-2 rounded-full bg-blue-400" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>

                        <button className={`mt-auto rounded-lg px-4 py-3 font-medium transition ${
                            plan.mostPopular
                                ? 'bg-blue-500 text-white hover:bg-blue-400'
                                : 'bg-slate-800 text-white hover:bg-slate-700'
                        }`}>
                            {plan.mostPopular ? 'Get Started' : 'Try Free'}
                        </button>
                    </div>
                ))}
              </div>
            </div> 
            
        </section>
    )
}