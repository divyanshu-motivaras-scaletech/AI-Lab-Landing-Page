import { ClosingCTA } from './components/ClosingCTA'
import { FeatureGrid } from './components/FeatureGrid'
import { Footer } from './components/Footer'
import { GdprUSP } from './components/GdprUSP'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { HowItWorks } from './components/HowItWorks'

function App() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:inline-block focus:rounded-md focus:bg-teal-800 focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-white focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-teal-300"
      >
        Skip to main content
      </a>
      <div className="min-h-svh bg-[#faf9f7] font-sans antialiased dark:bg-slate-950">
        <Header />
        <main id="main-content">
          <Hero />
          <GdprUSP />
          <FeatureGrid />
          <HowItWorks />
          <ClosingCTA />
          <Footer />
        </main>
      </div>
    </>
  )
}

export default App
