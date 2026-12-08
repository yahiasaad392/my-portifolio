import EdgeRails from '@/components/layout/EdgeRails'
import Footer from '@/components/layout/Footer'
import Navbar from '@/components/layout/Navbar'
import ClickSpark from '@/components/reactbits/ClickSpark'
import TargetCursor from '@/components/reactbits/TargetCursor'
import About from '@/components/sections/About'
import Certifications from '@/components/sections/Certifications'
import Contact from '@/components/sections/Contact'
import Hero from '@/components/sections/Hero'
import SelectedWork from '@/components/sections/SelectedWork'
import TechStack from '@/components/sections/TechStack'

export default function App() {
  return (
    <ClickSpark
      sparkColors={['#EDBB00', '#F7D34A', '#2E86DE', '#A50044']}
      sparkCount={8}
      sparkRadius={22}
      duration={400}
      className="min-h-screen bg-[#060A14] text-[#F4F6FB]"
    >
      <TargetCursor />
      <Navbar />
      <EdgeRails />
      <main>
        <Hero />
        <SelectedWork />
        <About />
        <TechStack />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </ClickSpark>
  )
}
