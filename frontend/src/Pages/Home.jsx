// Home.jsx atualizado
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      icon: 'bi-award',
      title: 'Excelência Jurídica',
      content: 'Reconhecidos pela expertise e resultados consistentes em casos complexos.'
    },
    {
      icon: 'bi-shield-check',
      title: 'Confiança e Segurança',
      content: 'Protocolos rigorosos de confidencialidade para proteger sua informação.'
    },
    {
      icon: 'bi-clock-history',
      title: 'Agilidade Processual',
      content: 'Processos otimizados para garantir resolução mais rápida dos seus casos.'
    },
    {
      icon: 'bi-people',
      title: 'Atendimento Personalizado',
      content: 'Cada cliente recebe atenção individualizada e acompanhamento dedicado.'
    }
  ];
  
  const values = [
    {
      icon: 'bi-gem',
      title: 'Ética Profissional',
      desc: 'Atuamos com absoluta transparência e integridade em todos os casos.'
    },
    {
      icon: 'bi-lightbulb',
      title: 'Inovação Jurídica',
      desc: 'Utilizamos as mais modernas ferramentas e estratégias para sua defesa.'
    },
    {
      icon: 'bi-heart',
      title: 'Compromisso Social',
      desc: 'Contribuímos ativamente para a justiça social e desenvolvimento comunitário.'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div className="conta">
      {/* HEADER PRINCIPAL */}
      <header className="home-header fade-in">
        <h1>FULANO ADVOCACIA</h1>
        <h3>Defendendo Seus Direitos e Interesses com Excelência Jurídica</h3>
        <p>Bem-vindo ao escritório Fulano Advocacia, onde a tradição jurídica encontra a inovação.</p>
        <p>Com mais de 15 anos de experiência, oferecemos soluções legais personalizadas para proteger seus interesses.</p>
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', marginTop: '2rem' }}>
          <Link to="/servicos">
            <button className="btnn">Agendar Consulta</button>
          </Link>
          <Link to="/sobre">
            <button className="conhecer">Conheça-nos</button>
          </Link>
        </div>
      </header>

      {/* SEÇÃO DE VALORES */}
      <section className="values-section">
        <h2 className="section-title">Nossos Valores</h2>
        <p className="section-subtitle">Princípios que orientam nossa atuação e garantem a qualidade dos serviços prestados</p>
        <div className="values-grid">
          {values.map((value, index) => (
            <div key={index} className="value-card fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <i className={`bi ${value.icon} value-icon`}></i>
              <h3 className="value-title">{value.title}</h3>
              <p className="value-desc">{value.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SLIDESHOW CARROSSEL */}
      <section className="slideshow-section">
        <div className="slide-container">
          <div className="slide fade-in">
            <i className={`bi ${slides[currentSlide].icon} slide-icon`}></i>
            <h3 className="slide-title">{slides[currentSlide].title}</h3>
            <p className="slide-content">{slides[currentSlide].content}</p>
          </div>
          <div className="slide-nav">
            {slides.map((_, index) => (
              <div
                key={index}
                className={`slide-dot ${index === currentSlide ? 'active' : ''}`}
                onClick={() => setCurrentSlide(index)}
              />
            ))}
          </div>
        </div>
      </section>

      
      {/* DETALHES DA EMPRESA */}
      <section className="company-details">
        <h2 className="det-title">Por que escolher a FULANO ADVOCACIA?</h2>

        <div className="detalhes fade-in">
          <h3 style={{ color: 'var(--secondary)', marginBottom: '1rem' }}>Compromisso com a Excelência</h3>
          <p>
            Nosso escritório se destaca pela qualidade técnica e pelo compromisso ético com cada cliente.
            Atuamos com estratégias personalizadas que consideram as particularidades de cada caso.
          </p>
        </div>

        <div className="detalhes fade-in" style={{ animationDelay: '0.1s' }}>
          <h3 style={{ color: 'var(--secondary)', marginBottom: '1rem' }}>Equipe Especializada</h3>
          <p>
            Contamos com profissionais com formação em instituições de excelência e experiência comprovada
            em tribunais superiores. Mantemos atualização constante através de programas de educação continuada.
          </p>
        </div>

        <div className="detalhes fade-in" style={{ animationDelay: '0.2s' }}>
          <h3 style={{ color: 'var(--secondary)', marginBottom: '1rem' }}>Tecnologia e Inovação</h3>
          <p>
            Utilizamos as mais modernas ferramentas tecnológicas para gestão de processos, garantindo
            agilidade, transparência e segurança na condução dos seus casos jurídicos.
          </p>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="cta-section">
        <div className="cta-content fade-in">
          <h2 className="cta-title">Pronto para Resolver seu Caso?</h2>
          <p className="cta-text">
            Entre em contato para uma consulta inicial sem compromisso. Analisaremos seu caso e indicaremos
            a melhor estratégia jurídica para atingir seus objetivos.
          </p>
          <div className="cta-buttons">
            <Link to="/contacto">
              <button className="btnn">Fale Conosco</button>
            </Link>
            <a href="tel:+5511999999999" className="btn btn-secondary">
              <i className="bi bi-telephone"></i> Ligue Agora
            </a>
          </div>
        </div>
      </section>

      {/* RECRUTAMENTO */}
      <section className="recruitment-section">
        <div className="recruitment-content fade-in">
          <h3 className="recruitment-title">Faça parte da nossa equipe</h3>
          <p className="recruitment-text">
            Buscamos profissionais talentosos, éticos e comprometidos com a excelência jurídica.
            Oferecemos ambiente de trabalho colaborativo e oportunidades de crescimento.
          </p>
          <Link to="/Recrutamento">
            <button className="btn-conatcto">
              <i className="bi bi-person-plus"></i> Cadastre seu Currículo
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
