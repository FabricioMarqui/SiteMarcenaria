import "../sections/Servicos.css";

function Servicos() {
  return (
    <section className="servicos"  id="servicos">
  <div className="container">
      <h2>Nossos Serviços</h2>
          <div className="servicos-grid">       
       <div className="card">
          <h3>Móveis Planejados</h3>
          <p>Projetos personalizados para cozinhas, quartos e escritórios.</p>
        </div>

        <div className="card">
          <h3>Reformas</h3>
          <p>Reforma e modernização de móveis antigos com acabamento premium.</p>
        </div>

        <div className="card">
          <h3>Instalação</h3>
          <p>Montagem e instalação com precisão e qualidade garantida.</p>
        </div>
         </div>
        </div>
    </section>
  );
}

export default Servicos;