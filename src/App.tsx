import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Programs from './components/Programs'
import { Statistics } from './components/Statistics'
import { Testimonials } from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-rb-dark">
      <Navbar />
      <Hero />
      <About />
      <Programs />
      <Statistics />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
