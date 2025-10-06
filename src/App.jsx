import './App.css'
import AboutSLider from './Components/AboutSLider'
import BannerSlider from './Components/BannerSlider'
import CustomerSupport from './Components/CustomerSupport'
import Footer from './Components/Footer'
import IconSection from './Components/Icon-section'
import ImagesGrid from './Components/ImagesGrid'
import Loader from './Components/Loader'
import Multitext from './Components/Multitext'
import Navbar from './Components/Navbar'
import Store from './Components/Store'
import VideoText from './VideoText'
import { IoIosArrowUp } from "react-icons/io";


function App() {

  return (
    <>
    <Loader />  
    <Navbar />
    <BannerSlider />
    <Multitext />
    <ImagesGrid />
    <IconSection />
    <VideoText />
    <AboutSLider />
    <CustomerSupport />
    <Store />
    <Footer />
    <div className="fixed-up">
 <a href="#"> <IoIosArrowUp /></a>

    </div>
    </>
  )
}

export default App
