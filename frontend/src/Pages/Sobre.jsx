import { Link } from "react-router-dom";
import "./Sobre.css";

function Sobre() {
  return (
    <div className="about-container">
      {/* HERO */}
      <section className="about-hero">
        <h1>FULANO ADVOCACIA - CONHEÇA NOSSA HISTÓRIA</h1>
        <p>
          Há mais de 15 anos a defender direitos com rigor, ética e compromisso.
        </p>
      </section>

      {/* HISTÓRIA */}
      <section className="about-history">
        <div className="about-text">
          <h2>Quem Somos</h2>
          <p>
            Somos um escritório de advocacia com vasta experiência em diversas
            áreas do direito, oferecendo soluções jurídicas eficazes e
            personalizadas para particulares e empresas.
          </p>

          <ul>
            <li>✔ Mais de 15 anos de experiência</li>
            <li>✔ Atendimento personalizado e próximo</li>
            <li>✔ Elevada taxa de sucesso em processos</li>
          </ul>
        </div>

        <div className="about-image">
          <img
            src="https://tse4.mm.bing.net/th/id/OIP.1G5ToKRdLLgBqumU9LUD9gHaE7?cb=thfvnext&rs=1&pid=ImgDetMain&o=7&rm=3"
            alt="Escritório de advocacia"
          />
        </div>
      </section>

      {/* VALORES */}
      <section className="about-values">
        <div className="value-card">
          <i className="bi bi-shield-check"></i>
          <h3>Missão</h3>
          <p>
            Defender os interesses dos nossos clientes com excelência, ética e
            integridade, garantindo segurança jurídica.
          </p>
        </div>

        <div className="value-card">
          <i className="bi bi-eye"></i>
          <h3>Visão</h3>
          <p>
            Ser referência no setor jurídico em Angola, reconhecido pela
            inovação e confiança.
          </p>
        </div>

        <div className="value-card">
          <i className="bi bi-heart"></i>
          <h3>Valores</h3>
          <p>
            Ética, transparência, compromisso, respeito e profissionalismo em
            todas as nossas ações.
          </p>
        </div>
      </section>

      {/* SERVIÇOS */}
      {/* SERVIÇOS */}
      <section className="about-services">
        <h2>O QUE NOS DIFERENCIA</h2>

        <div className="services-grid">
          <div className="service-card">
            <i className="bi bi-award"></i>
            <h4>Ética e Integridade</h4>
            <p>
              Atuamos com total transparência e respeito às normas jurídicas,
              garantindo confiança em cada processo.
            </p>
          </div>

          <div className="service-card">
            <i className="bi bi-globe-americas"></i>
            <h4>Visão Global</h4>
            <p>
              Com experiência internacional, oferecemos soluções adaptadas às
              exigências locais e globais.
            </p>
          </div>

          <div className="service-card">
            <i className="bi bi-people"></i>
            <h4>Trabalho em Equipe</h4>
            <p>
              Valorizamos a colaboração entre profissionais especializados para
              alcançar os melhores resultados.
            </p>
          </div>

          <div className="service-card">
            <i className="bi bi-lightbulb"></i>
            <h4>Soluções Inovadoras</h4>
            <p>
              Aplicamos estratégias modernas e criativas para resolver desafios
              jurídicos de forma eficaz.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Sobre;
