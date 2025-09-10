import logo from "../../img/logoDRS.png"
export const Header = () => {
    return (
        <header>
            <nav className="header">
                <img src={logo} />
                <div>
                    <a href="#home" className="menu__link ">Sobre mí</a>
                    <a href="#proyectos" className="menu__link ">Proyectos</a>
                    <a href="#tecnologias" className="menu__link ">Tecnologías</a>
                    <a href="#contacto" className="menu__link ">Contacto</a>
                </div>

                <div className="btn-menu-movil">
                    <label className="bar" htmlFor="check">
                    <input type="checkbox" id="check"/>

                        <span className="top"></span>
                        <span className="middle"></span>
                        <span className="bottom"></span>
                </label>    
                </div>
                
            </nav>
        </header>
    )
}