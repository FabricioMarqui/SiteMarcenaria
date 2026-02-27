import "../sections/Contato.css";

function Contato() {
  return (
    <section className="contato" id="contato">
  <div className="container">

      <h2>Solicite um Orçamento</h2>

      <div className="contato-info">
        <p><strong> Endereço:</strong> Av Henriqueta Lisboa 594, Praia Grande SP</p>
        <p><strong> Telefone:</strong> (13) 99700-2302</p>
        <p><strong> Email:</strong> wagner.marquesplanejados@gmail.com</p>
      </div>

      <a href="https://api.whatsapp.com/send/?phone=5513997002302&text=Ol%C3%A1%2C+gostaria+de+um+or%C3%A7amento&type=phone_number&app_absent=0&utm_source=ig" target="_blank" rel="noopener noreferrer">
        Fale pelo WhatsApp
      </a>
      </div>
    </section>
  );
}

export default Contato;