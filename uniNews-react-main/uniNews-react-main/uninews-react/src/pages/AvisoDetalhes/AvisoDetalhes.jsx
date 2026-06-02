import React, { useEffect, useState } from 'react';

import { useParams, useNavigate } from 'react-router-dom';

import { ArrowLeft, ExternalLink, Calendar, Tag, BookOpen } from 'lucide-react';

import './AvisoDetalhes.css';



function AvisoDetalhes() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [noticia, setNoticia] = useState(null);



  useEffect(() => {

    const salvos = JSON.parse(localStorage.getItem('avisos_uninews')) || [];

    // Avisos padrão para fallback se não encontrar nos salvos

    const padrao = [

      { id: 1, tipo: "URGENTE", Title: "ProMAI - Mobilidade Internacional", Description: "Detalhes sobre o programa de mobilidade...", Category: "GERAL", Area: "Tecnologia", Date: "27/05/2026", Time: "10:00", Link: "https://google.com" },

      { id: 2, tipo: "EDITAL", Title: "Edital Iniciação Científica", Description: "Informações sobre bolsas de IC...", Category: "GERAL", Area: "Saúde", Date: "26/05/2026", Time: "14:00", Link: "" }

    ];

   

    const todas = [...salvos, ...padrao];

    const encontrada = todas.find(a => String(a.id) === String(id));

    setNoticia(encontrada);

  }, [id]);



  if (!noticia) return <div className="loading">Carregando notícia...</div>;



  return (

    <div className="detalhes-page">

      <div className="detalhes-container">

        <button className="btn-voltar" onClick={() => navigate(-1)}>

          <ArrowLeft size={20} /> Voltar para Avisos

        </button>



        <article className="detalhes-card">

          <header className="detalhes-header">

            <div className="detalhes-badges">

              <span className="badge-area">{noticia.Area}</span>

              <span className="badge-cat"><Tag size={14} /> {noticia.Category}</span>

            </div>

            <h1 className="detalhes-titulo">{noticia.Title}</h1>

            <div className="detalhes-meta">

              <Calendar size={16} />

              <span>{noticia.Date || 'Data não informada'} às {noticia.Time || '--:--'}</span>

            </div>

          </header>



          <section className="detalhes-corpo">

            <div className="corpo-titulo">

              <BookOpen size={20} />

              <h2>Descrição Detalhada</h2>

            </div>

            <p className="descricao-texto">{noticia.Description || 'Sem descrição adicional disponível.'}</p>

          </section>



          <footer className="detalhes-footer">

            {noticia.Link ? (

              <a href={noticia.Link} target="_blank" rel="noopener noreferrer" className="btn-link-externo">

                Acessar Link Oficial <ExternalLink size={18} />

              </a>

            ) : (

              <p className="no-link-msg">Este aviso não possui links externos vinculados.</p>

            )}

          </footer>

        </article>

      </div>

    </div>

  );

}



export default AvisoDetalhes;