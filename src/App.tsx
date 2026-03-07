import { Toaster } from 'react-hot-toast'
import { About } from './components/organisms/about'
import { Contact } from './components/organisms/contact'
import { Education } from './components/organisms/education'
import { Experience } from './components/organisms/experience'
import { Footer } from './components/organisms/footer'
import { Hero } from './components/organisms/hero'
import { Navbar } from './components/organisms/navbar'
import { Skills } from './components/organisms/skills'
import './index.css'

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Education />
      <Contact />
      <Footer />
      <Toaster
        position="bottom-center"
        toastOptions={{
          duration: 3000,
          style: {
            fontSize: '14px',
          }
        }}

      />
    </div>
  )
}

export default App
