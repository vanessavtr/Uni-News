import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import './Home.css';

function Home() {
  const navigate = useNavigate();
  
  const [slides] = useState([
    { id: "s1", src: "public/banner_propaganda.png", link: "/avisos" },
    { id: "s2", src: "/pictures/vaga.png", link: "/avisos" }
  ]);
  const [eventos, setEventos] = useState([]);
  const [avisos, setAvisos] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    // 1. Carregar Eventos Reais (Padrão TodosEventos)
    const eventosSalvos = JSON.parse(localStorage.getItem('eventos_custom')) || [];
    const ultimosEventos = eventosSalvos.slice(-3).reverse().map(ev => ({
      id: ev.id,
      titulo: ev.title,
      minister: ev.minister,
      local: ev.location,
      categoria: ev.category
    }));
    setEventos(ultimosEventos);

    // 2. Carregar Notícias Reais (Padrão Avisos)
    const avisosSalvos = JSON.parse(localStorage.getItem('avisos_uninews')) || [];
    const avisosPadrao = [
      { id: 1, Title: "ProMAI - Mobilidade Internacional", Category: "GERAL", Date: "27/05/2026", Area: "Tecnologia" },
      { id: 2, Title: "Edital Iniciação Científica", Category: "GERAL", Date: "26/05/2026", Area: "Saúde" }
    ];

    const todosAvisos = avisosSalvos.length > 0 ? avisosSalvos : avisosPadrao;
    setAvisos(todosAvisos.slice(-3).reverse());
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  const prevSlide = () => setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [currentSlide]);

  return (
    <div className="home-container">
      <section className="carousel-wrapper">
        <div className="carousel-main">
          {slides.map((slide, index) => (
            <div 
              key={slide.id}
              className={`slide-unit ${index === currentSlide ? 'active' : ''}`}
              onClick={() => navigate(slide.link)}
            >
              <img src={slide.src} alt="Destaque UniNews" />
            </div>
          ))}
          <button className="arrow-btn prev" onClick={(e) => { e.stopPropagation(); prevSlide(); }}>&#10094;</button>
          <button className="arrow-btn next" onClick={(e) => { e.stopPropagation(); nextSlide(); }}>&#10095;</button>
        </div>
      </section>

      <main className="main-layout">
        {/* SEÇÃO EVENTOS (PADRÃO TODOSEVENTOS.JSX) */}
        <section className="content-box">
          <h2 className="blue-title">Próximos Eventos</h2>
          <div className="events-grid-dynamic">
            {eventos.map(ev => (
              <div key={ev.id} className="card-evento-home" onClick={() => navigate(`/evento/${ev.id}`)}>
                <div className="card-header-info">
                  <h3 className="card-text">{ev.titulo}</h3>
                  {ev.minister && <span className="minister-name">Por: {ev.minister}</span>}
                </div>
                
                <div className="card-footer-details">
                  <p className="event-loc">{ev.local || "Local a definir"}</p>
                  <div className="tags">
                    {ev.categoria && (
                      <span className="tag dynamic-tag">{ev.categoria}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SEÇÃO NOTÍCIAS (PADRÃO AVISOS.JSX) */}
        <section className="content-box">
          <h2 className="blue-title">Notícias em Destaque</h2>
          <div className="avisos-lista">
            {avisos.map(aviso => (
              <div className="aviso-card" key={aviso.id}>
                <div className="aviso-left-content">
                  <span className="aviso-tag">{aviso.Category || aviso.tipo || 'GERAL'}</span>
                  <div className="info-texto">
                    <h3 className="aviso-titulo-texto">{aviso.Title || aviso.titulo}</h3>
                    <div className="aviso-meta">
                      {aviso.Date} {aviso.Area && `• ${aviso.Area}`}
                    </div>
                  </div>
                </div>
                
                <button 
                  onClick={() => navigate(`/aviso/${aviso.id}`)} 
                  className="btn-ler-mais-styled"
                >
                  Ler mais <ChevronRight size={16} />
                </button>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default Home;