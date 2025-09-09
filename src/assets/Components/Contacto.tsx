import copy from "../../img/copia.png"
import { useRef, useState, useEffect } from "react";
import imgGithub from "../../img/github.png"
import imgLinkd from "../../img/linkedin.png"
import imgCv from "../../img/curriculum-vitae.png"
import CV from "../../docs/CV.pdf"
import imgGmail from "../../img/gmail.png"

import { motion } from "framer-motion"


export const Contacto = () => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [copiado, setCopiado] = useState(false)
  const onClickCopy = () => {
    if (inputRef.current !== null) {
      navigator.clipboard.writeText(inputRef.current.value)
      setCopiado(true)
      setTimeout(() => setCopiado(false), 2000)

    }
    else {
      setCopiado(false)
    }
  }


  const contactoRef = useRef<HTMLDivElement>(null)
  const [hasBeenVisible, setHasBeenVisible] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasBeenVisible(true); // Solo cambia a true, nunca vuelve a false
        }
      },
      { threshold: 0.3 }
    )

    if (contactoRef.current) observer.observe(contactoRef.current)

    return () => {
      if (contactoRef.current) observer.unobserve(contactoRef.current)
    }

  }, [])

  return (
    <div className="contacto" id="contacto" ref={contactoRef}>
      <motion.h1
        initial={{ x: -300, opacity: 0 }}
        animate={hasBeenVisible ? { x: 0, opacity: 1 } : { x: -300, opacity: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 15 }}
      >
        <span>
          Contacto
        </span>
      </motion.h1>

      <div className="contacto-contenedor">
        <motion.div className="input-container"
          initial={{ x: -300, opacity: 0 }}
          animate={hasBeenVisible ? { x: 0, opacity: 1 } : { x: -300, opacity: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 15 }}
        >
          <input ref={inputRef} type="text" className="input" value="danielruizdeveloper@gmail.com" />
          <span title="Copiar!" onClick={onClickCopy}>
            <img src={copy} alt="" />
          </span>
          {copiado && <span className="tooltip">¡Copiado!</span>}
        </motion.div>


        <motion.div
          initial={{ x: 300, opacity: 0 }}
          animate={hasBeenVisible ? { x: 0, opacity: 1 } : { x: 300, opacity: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 15 }}
          className="social-login-icons" style={{ width: "100%", justifyContent: "center" }}>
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
        </motion.div>
      </div>
    </div>
  )
}