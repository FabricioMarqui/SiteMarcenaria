import Navbar from './components/layout/Navbar'
import Contato from './components/sections/Contato'
import Hero from './components/sections/Hero'
import Portfolio from './components/sections/Portfolio'
import Servicos from './components/sections/Servicos'
import Sobre from './components/sections/Sobre'
import WhatsAppButton from "./components/WhatsAppButton"
import Footer from './components/sections/Footer'
import './App.css'

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Sobre />
      <Servicos />
      <Portfolio />
      <Contato />
      <WhatsAppButton />
      <Footer   />
    </>
  )
}

export default App