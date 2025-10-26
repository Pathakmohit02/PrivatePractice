import './App.css'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import Articles from './components/Articles/Articles'
import TeamSection from './components/TeamSection/TeamSection'
import NewsResearch from "./components/NewsResearch/NewsResearch"
import ContactUs from "./components/ContactUs/ContactUs"
import Footer from './components/Footer/Footer'

function App() {
  

  return (
    <>
    <Navbar/>
    <Hero/>
    <TeamSection/>
    <Articles/>    
    <NewsResearch/>
    <ContactUs/>
    <Footer/>
     
    </>
  )
}

export default App
