import Navbar from './components/Navbar'
import Carousel from './components/Carousel'
import FlashSale from './components/FlashSale'
import Categories from './components/Categories'
import JustForYou from './components/JustForYou'
import LoadMore from './components/LoadMore'
import PayMethod from './components/PayMethod'
import Text from './components/Text'
import Footer from './components/Footer'
import  Button  from './components/Button'
import './App.css'
import Icons from './components/icons'



function App() {


  return (
    <>
      <Navbar />
      <Carousel />
      <FlashSale />
      <Categories />
      <JustForYou />
      <LoadMore />
      <PayMethod />
      <Text />
      <Footer/>
      <Button />
      <Icons />
    </>
  )
}

export default App
