
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Pricing from './components/Pricing'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer' 
import './App.css'
import Features from './components/Features'

function App() {
 

  return (

  <div className='min-h-screen bg-slate-950 text-white overflow-hidden'> 
   <Navbar />
   <Hero />
   
   <Testimonials />
   <Footer /> 
   <Features />  
   <Pricing />
     
  
  </div> 
  )
}

export default App
