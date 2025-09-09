export const Footer = () => {
    return (
        <footer>
            {/* Línea horizontal decorativa con degradado */}
            <hr
                style={{
                    width: "100%", // Ocupa el 85% del ancho
                    left: "50%", // Centrada horizontalmente
                    transform: "translateX(-50%)", // Ajuste para centrar
                    color: "#fff"
                }}
            />
  
            {/* Contenedor principal del footer */}
            <div
                style={{ padding: "0% 5%", width: "100%" }} // Espaciado y ajuste de ancho
                className="contenidoFooter"
            >
                {/* Texto de derechos reservados */}
                <span style={{display:"flex"}}>
                    © 2025 Daniel Ruiz Soto &nbsp; 
                    <span aria-hidden="true" className="hidden md:inline">|</span> 
                    {/* Separador visible solo en pantallas grandes */}
                    <br aria-hidden="true" className="block md:hidden" />
                    {/* Salto de línea visible solo en pantallas pequeñas */}
                    &nbsp; Todos los derechos reservados.
                </span>



            </div>
        </footer>
    );
  };