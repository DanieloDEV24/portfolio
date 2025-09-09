import imagenLogo from "../../img/logoDRS.png"

export const CardReservalo = () => {
  return (
    <div className="card" id="reservalo">
      <div className="top-section">
        <div className="border" />
        <div className="icons">
          <div className="logo">
            <img src={imagenLogo} alt="" />
          </div>
        </div>
      </div>
      <div className="bottom-section">
        <span className="title">RESERVALO!!</span>
        <p>Reservalo!! es una aplicación web que se encarga de la gestión y reservas de instalaciones municipales, dependiendo del rol del usuario </p>
        <div className="skills">
          <span>Codeigniter</span>
          <span>JQuery</span>
          <span>Php</span>
          <span>JavaScript</span>
          <span>MySQL</span>
          <span>HTML & CSS</span>
          <span>Boostrap</span>
        </div>
        <div className="github-demo">
          <a href="">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
            </svg>

          </a>
          <a href="">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
            // stroke-width="2"
            // stroke-linecap="round"
            // stroke-linejoin="round"
            >
              <title /><path d="M15.5,6H13V4a1,1,0,0,0-2,0V6H8.5a7.5,7.5,0,0,0,0,15h7a7.5,7.5,0,0,0,0-15Zm0,13h-7a5.5,5.5,0,0,1,0-11h7a5.5,5.5,0,0,1,0,11Z" /><path d="M10,12.5H9v-1a1,1,0,0,0-2,0v1H6a1,1,0,0,0,0,2H7v1a1,1,0,0,0,2,0v-1h1a1,1,0,0,0,0-2Z" /><circle cx="18" cy="12" r="1" /><circle cx="16" cy="15" r="1" /></svg>
          </a>
        </div>
      </div>
    </div>
  );
}


