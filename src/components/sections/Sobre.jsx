import "../sections/Sobre.css";

function Sobre() {
  return (
    <section className="sobre" id="sobre">
  <div className="container sobre-container">
    <div className="sobre-texto">
          <h2>Sobre Nós</h2>
          <p>
            A Marcenaria Marqui atua há mais de 15 anos criando móveis sob medida
            com alto padrão de qualidade. Nosso foco é transformar ambientes com
            design moderno, funcionalidade e acabamento impecável.
          </p>
          <p>
            Trabalhamos com materiais selecionados e equipe especializada para
            entregar projetos únicos e duradouros.
          </p>
        </div>

       <div className="sobre-imagem">
      <img src="https://images.unsplash.com/photo-1588854337221-4cf9fa96059c" />
    </div>
  </div>
</section>
  );
}

export default Sobre;