import Nav from './components/Nav'
import Hero from './components/Hero'
import Problem from './components/Problem'
import Solution from './components/Solution'
import HowItWorks from './components/HowItWorks'
import WhoItsFor from './components/WhoItsFor'
import Proof from './components/Proof'
import LiveDemo from './components/LiveDemo'
import Pricing from './components/Pricing'
import CTA from './components/CTA'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <HowItWorks />
        <WhoItsFor />
        <Proof />
        <LiveDemo />
        <Pricing />
        <CTA />
      </main>
      <Footer />
    </>
  )
}

export default App
