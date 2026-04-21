import "./Footer.css";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <div className="footer">
      <header className="footer-header">
        <Link><i className="bi bi-facebook"></i></Link>
        <Link><i className="bi bi-google"></i></Link>
        <Link><i className="bi bi-whatsapp"></i></Link>
      </header>
      <hr />
      <div className="desen">
        <p> &copy;{new Date().getFullYear()} Desenvolvido pela JD Tecnologia. Todos direitos reservados</p>
      </div>
    </div>
  );
}

export default Footer;