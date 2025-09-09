import './App.css'
import { Home } from './assets/Components/Home'
import { Header } from './assets/Components/Header'
import { Projects } from './assets/Components/Projects'
import { Skills } from './assets/Components/Skills'
import { Footer } from './assets/Components/Footer'
import { Contacto } from './assets/Components/Contacto'

function App() {
  return ( 
  <>
  <Header></Header>
  <Home></Home>
  <Projects></Projects>
  <Skills></Skills>
  <Contacto></Contacto>
  <Footer></Footer>
  </>
  )
}

export default App
