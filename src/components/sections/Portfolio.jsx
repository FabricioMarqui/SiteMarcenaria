import "../sections/Portfolio.css";
import logo from "../../assets/img1.jpg"
import imagem1 from "../../assets/img1.jpg";
import imagem2 from "../../assets/img2.jpg";
import imagem3 from "../../assets/img3.jpg";
import imagem4 from "../../assets/img4.jpg";
import imagem5 from "../../assets/img5.jpg";
import imagem6 from "../../assets/img6.jpg";



function Portfolio() {
  return (
    <section className="portfolio" id="portfolio">
  <div className="container">
      <h2>Projetos Recentes</h2>

   <div className="portfolio-grid">      
        <img src={imagem1}/>
        <img src={imagem2}/>
        <img src={imagem3}/>
        <img src={imagem4}/>
        <img src={imagem5}/>
        <img src={imagem6}/>
      </div>
        </div>

    </section>
  );
}

export default Portfolio;