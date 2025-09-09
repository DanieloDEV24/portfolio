import { CardReservalo } from "./CardReservalo";
import { CardRotMoncayo } from "./CardRotulosMoncayo";

import { motion } from "motion/react"

import { useRef, useState, useEffect } from "react";

export const Projects = () => {

    const [hasBeenVisible, setHasBeenVisible] = useState(false)
    const projectsRef = useRef(null)

    useEffect(() => {
        const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
                setHasBeenVisible(true); // Solo cambia a true, nunca vuelve a false
            }
        },
        { threshold: 0.3 }
        )
    
        if(projectsRef.current) observer.observe(projectsRef.current)
        
          return () => {
            if(projectsRef.current) observer.unobserve(projectsRef.current)
          }
    
      }, [])

    return (
        <div className="projects" id="proyectos" ref={projectsRef}>
            <motion.h1
                initial={{ x: -300, opacity: 0 }}
                animate={hasBeenVisible ? { x: 0, opacity: 1 }: { x: -300, opacity: 0 }}
                transition={{ type: "spring", stiffness: 100, damping: 15 }}
            >
                <span>
                    Proyectos
                </span>
            </motion.h1>
            <motion.div 
                initial={{ x: -300, opacity: 0 }}
                animate={hasBeenVisible ? { x: 0, opacity: 1 }: { x: -300, opacity: 0 }}
                transition={{ type: "spring", stiffness: 100, damping: 15 }}
                className="projects-list"
            >
                <CardReservalo></CardReservalo>
                <CardRotMoncayo></CardRotMoncayo>
            </motion.div>
        </div>
    )
}