import "./Recrutamento.css";
import { Link } from "react-router-dom";

function Recrutamento() {
  return (
    <div className="conta">
      <header className="recru-header">
        <h1>Recrutamento</h1>
        <p>
          Junte-se à nossa equipe de excelência e desenvolva a sua carreira connosco.
        </p>
      </header>

      <main className="ro">

        {/* CARD 1 */}
        <div className="card">
          <i className="service-icon bi bi-person-check"></i>
          <p className="service-title">Advogado Sénior</p>
          <p className="area">Direito Civil / Trabalhista</p>

          <div className="local">
            <i className="bi bi-geo-alt"></i>
            <span>Luanda</span>
          </div>

          <div className="candi">
            <Link to="/candidatar">Candidatar-se</Link>
          </div>
        </div>

        {/* CARD 2 */}
        <div className="card">
          <i className="service-icon bi bi-mortarboard"></i>
          <p className="service-title">Estagiário de Direito</p>
          <p className="area">Pesquisa Jurídica</p>

          <div className="local">
            <i className="bi bi-geo-alt"></i>
            <span>Luanda</span>
          </div>

          <div className="candi">
            <Link to="/candidatar">Candidatar-se</Link>
          </div>
        </div>

        {/* CARD 3 */}
        <div className="card">
          <i className="service-icon bi bi-briefcase"></i>
          <p className="service-title">Assistente Jurídico</p>
          <p className="area">Administrativo / Contratual</p>

          <div className="local">
            <i className="bi bi-geo-alt"></i>
            <span>Luanda</span>
          </div>

          <div className="candi">
            <Link to="/candidatar">Candidatar-se</Link>
          </div>
        </div>

        {/* EMAIL */}
        <div className="email">
          <div className="envelope">
            <i className="bi bi-envelope-open"></i>
          </div>

          <div className="curri">
            <p>Envie o seu currículo</p>
            <i>recrutamento@fulanoadvocacia.co.ao</i>
          </div>
        </div>

      </main>
    </div>
  );
}

export default Recrutamento;