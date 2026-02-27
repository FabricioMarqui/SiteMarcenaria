import "../sections/Portfolio.css";

function Portfolio() {
  return (
    <section className="portfolio" id="portfolio">
  <div className="container">
      <h2>Projetos Recentes</h2>

   <div className="portfolio-grid">      
        <img src="/src/assets/img1.jpg" />
        <img src="/src/assets/img2.jpg" />
        <img src="/src/assets/img3.jpg" />
        <img src="/src/assets/img4.jpg" />
        <img src="/src/assets/img5.jpg" />
        <img src="/src/assets/img6.jpg" />
      </div>
        </div>

    </section>
  );
}

export default Portfolio;