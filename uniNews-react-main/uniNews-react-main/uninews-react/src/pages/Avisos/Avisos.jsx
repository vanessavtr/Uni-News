// src/pages/Avisos/Avisos.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Filter, Star, ChevronRight } from 'lucide-react';
import './Avisos.css';

function Avisos() {
  const navigate = useNavigate();
  const [listaAvisos, setListaAvisos] = useState([]);
  const [avisosFiltrados, setAvisosFiltrados] = useState([]);
  const [filtroAtivo, setFiltroAtivo] = useState('Todas as Notícias'); // Padrão agora é Todas
  const [categorias, setCategorias] = useState([]);
  const [dropdownAberto, setDropdownAberto] = useState(false);
  const [usuarioLogado, setUsuarioLogado] = useState(null);

  const AVISOS_PADRAO = [
    { id: 1, tipo: "URGENTE", Title: "ProMAI - Mobilidade Internacional", Description: "O programa de mobilidade internacional está com inscrições abertas para o próximo semestre.", Category: "GERAL", Area: "Tecnologia", Date: "27/05/2026", Time: "10:00", Link: "https://google.com" },
    { id: 2, tipo: "EDITAL", Title: "Edital Iniciação Científica", Description: "Confira as regras para participar da iniciação científica deste ano.", Category: "GERAL", Area: "Saúde", Date: "26/05/2026", Time: "14:00", Link: "" }
  ];

  useEffect(() => {
    // 1. Verificar se há usuário logado e seus interesses
    const sessao = JSON.parse(localStorage.getItem('usuario_sessao'));
    setUsuarioLogado(sessao);

    // 2. Carregar dados
    const salvos = JSON.parse(localStorage.getItem('avisos_uninews')) || [];
    const cats = JSON.parse(localStorage.getItem('config_categorias_avisos')) || ['GERAL', 'TI', 'SAUDE', 'OFICINA'];
    const todosAvisos = salvos.length > 0 ? [...salvos, ...AVISOS_PADRAO] : AVISOS_PADRAO;
    
    setListaAvisos(todosAvisos);
    setCategorias(cats);

    // 3. Definir filtro inicial: Se logado, tenta "Para Você", senão "Todas"
    const filtroInicial = sessao ? 'Para Você' : 'Todas as Notícias';
    aplicarFiltro(filtroInicial, todosAvisos, sessao);
  }, []);

  const aplicarFiltro = (tipo, lista = listaAvisos, sessao = usuarioLogado) => {
    setFiltroAtivo(tipo);
    setDropdownAberto(false);

    if (tipo === 'Para Você' && sessao) {
      // Filtra por categorias que o usuário marcou como interesse no Perfil
      const interesses = sessao.interests || [];
      const recomendados = lista.filter(a => 
        interesses.includes(a.Category?.toUpperCase()) || a.Area === sessao.course
      );
      setAvisosFiltrados(recomendados);
    } else if (tipo === 'Todas as Notícias' || tipo === 'Para Você') {
      // Se "Para Você" for clicado sem login (segurança), mostra todas
      setAvisosFiltrados(lista);
      setFiltroAtivo('Todas as Notícias');
    } else {
      const porCategoria = lista.filter(a => a.Category?.toUpperCase() === tipo.toUpperCase());
      setAvisosFiltrados(porCategoria);
    }
  };

  return (
    <main className="container-avisos">
      <div className="header-noticias">
        <div>
          <h1 className="section-title">
            {filtroAtivo === 'Todas as Notícias' ? 'Todas as Notícias' : 'Notícias em Destaque'}
          </h1>
          {/* Subtítulo dinâmico baseado no login */}
          {filtroAtivo === 'Para Você' && usuarioLogado && (
            <p className="subtitle-filtro">Exibindo notícias baseadas no seu curso e interesses ✨</p>
          )}
        </div>

        <div className="filtro-wrapper">
          <div className={`custom-select-container ${dropdownAberto ? 'active' : ''}`}>
            <button className="select-trigger" onClick={() => setDropdownAberto(!dropdownAberto)}>
              <Filter size={18} />
              <span className="selected-value">
                {filtroAtivo === 'Para Você' ? (
                  <><Star size={14} fill="#f1c40f" color="#f1c40f" /> Para Você</>
                ) : filtroAtivo}
              </span>
              <span className={`arrow ${dropdownAberto ? 'up' : 'down'}`}></span>
            </button>

            {dropdownAberto && (
              <div className="select-dropdown">
                {/* RENDERIZAÇÃO CONDICIONAL DO FILTRO "PARA VOCÊ" */}
                {usuarioLogado && (
                  <div className="select-option special" onClick={() => aplicarFiltro('Para Você')}>
                      <Star size={14} fill="#f1c40f" color="#f1c40f" /> Para Você
                  </div>
                )}
                
                <div className="select-option" onClick={() => aplicarFiltro('Todas as Notícias')}>
                  Todas as Notícias
                </div>
                <div className="divider-label">Categorias</div>
                {categorias.map(cat => (
                  <div key={cat} className="select-option" onClick={() => aplicarFiltro(cat)}>
                    {cat.toUpperCase()}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="avisos-lista">
        {avisosFiltrados.length > 0 ? (
          avisosFiltrados.map(aviso => (
            <div className={`aviso-card ${aviso.classe || 'tipo-novo'}`} key={aviso.id}>
              <div className="aviso-left-content">
                <span className="aviso-tag">{aviso.Category || aviso.tipo}</span>
                <div className="info-texto">
                  <h3 className="aviso-titulo-texto">{aviso.Title}</h3>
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
          ))
        ) : (
          <div className="aviso-vazio">
            {filtroAtivo === 'Para Você' 
              ? "Ainda não há notícias para seus interesses específicos. Explore 'Todas as Notícias'!" 
              : "Nenhuma notícia encontrada nesta categoria."}
          </div>
        )}
      </div>
    </main>
  );
}

export default Avisos;