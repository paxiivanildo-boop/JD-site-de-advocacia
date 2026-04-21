import "./Contacto.css";

function Contacto() {
  return (
    <div className="contacto-container">
      
      <header className="contacto-header">
        <h1>FULANO ADVOCACIA - CONTACTO</h1>
      </header>

      <main className="contacto-grid">

        {/* INFO + MAPA */}
        <div className="contacto-info">
          <div className="contacto-map">
            Mapa Aqui
          </div>

          <div className="contacto-details">
            <p><strong>Endereço:</strong> Luanda, Avenida Deolinda Rodrigues</p>
            <p><strong>Telefone:</strong> +244 900 000 000</p>
            <p><strong>Email:</strong> contacto@fulanoadvocacia.ao</p>
            <p><strong>Horário:</strong> Seg - Sex, 08h às 17h</p>
          </div>
        </div>

        {/* FORMULÁRIO */}
        <form className="contacto-form">
          <input type="text" placeholder="Nome completo" />
          <input type="email" placeholder="E-mail" />
          <input type="text" placeholder="Assunto" />
          <textarea placeholder="Mensagem"></textarea>
          <button type="submit">ENVIAR MENSAGEM</button>
        </form>

      </main>

    </div>
  );
}

export default Contacto;