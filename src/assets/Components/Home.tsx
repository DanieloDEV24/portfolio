import imgOrdenador from "../../img/ordenador4.png"
import imgGithub from "../../img/github.png"
import imgLinkd from "../../img/linkedin.png"
import imgCv from "../../img/curriculum-vitae.png"
import CV from "../../docs/CV.pdf"
import imgGmail from "../../img/gmail.png"

import { motion } from "motion/react"

import { useEffect, useRef, useState } from "react"


export const Home = () => {

  const [hasBeenVisible, setHasBeenVisible] = useState(false)
  const homeRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
            setHasBeenVisible(true); // Solo cambia a true, nunca vuelve a false
        }
    },
    { threshold: 0.3 }
    )

    if(homeRef.current) observer.observe(homeRef.current)
    
      return () => {
        if(homeRef.current) observer.unobserve(homeRef.current)
      }

  }, [])

  return (
    <div className="home" id="home" ref={homeRef}>
      <motion.div
        initial={{ x: -200, opacity: 0 }}  // Comienza a la izquierda y transparente
        animate={hasBeenVisible ? { x: 0, opacity: 1 } : { x: -200, opacity: 0 }}     // Llega a su posición original y visible
        transition={{ duration: 0.8, ease: "easeOut" }} // Suavidad del movimiento
      >
        <h1>Bienvenido.</h1>
        <p>
          ¡Hola!👋 soy <strong>Dani</strong>. Soy un desarrollador web full stack al que le apasiona crear experiencias digitales eficientes y atractivas, desde sitios web dinámicos hasta aplicaciones escalables. Mi enfoque se basa en código limpio, accesibilidad y rendimiento. ¡Echa un vistazo a mis proyectos y hablemos!


        </p>
        <div className="social-login-icons">
          <div className="socialcontainer">
            <a href="https://github.com/DanieloDEV24/DanieloDEV24" target="_blank" className="icon social-icon-1-1">
              <img src={imgGithub} alt="" />
            </a>
            <a href="https://github.com/DanieloDEV24/DanieloDEV24" target="_blank" className="social-icon-1">
              <img src={imgGithub} alt="" />
            </a>
          </div>
          <div className="socialcontainer">
            <a href="https://www.linkedin.com/in/daniel-ruiz-soto-831885315/" target="_blank" className="icon social-icon-2-2">
              <img src={imgLinkd} alt="" />
            </a>
            <a href="https://www.linkedin.com/in/daniel-ruiz-soto-831885315/" target="_blank" className="social-icon-2">
              <img src={imgLinkd} alt="" />
            </a>
          </div>
          <div className="socialcontainer">
            <a href={CV} download target="_blank" className="icon social-icon-3-3">
              <img src={imgCv} alt="" />
            </a>
            <a href={CV} download target="_blank" className="social-icon-3">
              <img src={imgCv} alt="" />
            </a>
          </div>

          <div className="socialcontainer">
            <a href="mailto:danielruizdeveloper@gmail.com" target="_blank" className="icon social-icon-3-3">
              <img src={imgGmail} alt="" />
            </a>
            <a href="mailto:danielruizdeveloper@gmail.com" target="_blank" className="social-icon-3">
              <img src={imgGmail} alt="" />
            </a>
          </div>
        </div>

      </motion.div>
      
      <motion.img 
        src={imgOrdenador} 
        alt=""
        initial={{ x: 200, opacity: 0 }}  // Comienza a la izquierda y transparente
        animate={{ x: 0, opacity: 1 }}     // Llega a su posición original y visible
        transition={{ duration: 0.8, ease: "easeOut" }} // Suavidad del movimiento
      />
    </div>
  )
}