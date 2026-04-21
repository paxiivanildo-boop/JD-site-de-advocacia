import "./Servicos.css";
import { Link } from "react-router-dom";

function Servicos() {
  return (
    <div className="servicos-container">
      <header className="servicos-header">
        <h1>FULANO ADVOCACIA - NOSSOS SERVIÇOS</h1>
        <p>
          Oferecemos soluções jurídicas completas e personalizadas para atender
          às suas necessidades.
        </p>
      </header>

      <main className="servicos-grid">

        <div className="servico-card">
          <i className="bi bi-house servico-icon"></i>
          <p className="servico-title">Direito Civil</p>
          <p className="servico-desc">
            Atuação em contratos, responsabilidade civil, indemnizações e conflitos em geral.
          </p>
        </div>

        <div className="servico-card">
          <i className="bi bi-briefcase servico-icon"></i>
          <p className="servico-title">Direito Trabalhista</p>
          <p className="servico-desc">
            Defesa de trabalhadores e empresas em processos laborais e rescisões.
          </p>
        </div>

        <div className="servico-card">
          <i className="bi bi-receipt servico-icon"></i>
          <p className="servico-title">Direito Tributário</p>
          <p className="servico-desc">
            Planejamento fiscal e defesa em questões tributárias e impostos.
          </p>
        </div>

        <div className="servico-card">
          <i className="bi bi-building servico-icon"></i>
          <p className="servico-title">Direito Imobiliário</p>
          <p className="servico-desc">
            Compra, venda, arrendamento e regularização de imóveis.
          </p>
        </div>

        <div className="servico-card">
          <i className="bi bi-people servico-icon"></i>
          <p className="servico-title">Família e Sucessões</p>
          <p className="servico-desc">
            Divórcios, guarda, pensão alimentícia e heranças.
          </p>
        </div>

        <div className="servico-card">
          <i className="bi bi-file-earmark servico-icon"></i>
          <p className="servico-title">Contratos Empresariais</p>
          <p className="servico-desc">
            Elaboração e revisão de contratos para empresas e negócios.
          </p>
        </div>

        {/* CTA */}
        <div className="servicos-cta">
          <i className="bi bi-envelope servicos-cta-icon"></i>
          <div>
            <p className="servicos-cta-text">
              Precisa de ajuda jurídica? Fale connosco agora mesmo.
            </p>
            <Link to="/contacto" className="servicos-btn">
              Solicitar Consulta
            </Link>
          </div>
        </div>

      </main>
    </div>
  );
}

export default Servicos;