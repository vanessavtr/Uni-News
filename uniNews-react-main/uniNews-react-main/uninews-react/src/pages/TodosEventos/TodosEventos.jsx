// src/pages/TodosEventos/TodosEventos.jsx
import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Filter } from 'lucide-react';
import './TodosEventos.css';

function TodosEventos() {
  const [filtroAtivo, setFiltroAtivo] = useState('recomendados');
  const [eventos, setEventos] = useState([]);
  const [categoriasDisponiveis, setCategoriasDisponiveis] = useState([]);
  const [meusInteresses, setMeusInteresses] = useState([]);

  const carregarDados = useCallback(() => {
    // 1. Carrega Eventos
    const salvos = JSON.parse(localStorage.getItem('eventos_custom') || '[]');
    setEventos(salvos);

    // 2. Carrega Interesses do Usuário Logado
    const sessao = JSON.parse(localStorage.getItem('usuario_sessao') || '{}');
    
    // Agora buscamos 'interesses' (conforme padronizado no Login.jsx)
    // O fallback garante que se o campo vier com outro nome, ele não quebre
    const interesses = sessao.interesses || sessao.interests || [];
    setMeusInteresses(interesses);

    // 3. Extrai categorias únicas
    const cats = salvos.reduce((acc, ev) => {
      if (ev.category && !acc.includes(ev.category.toLowerCase())) {
        acc.push(ev.category.toLowerCase());
      }
      return acc;
    }, []);
    setCategoriasDisponiveis(cats);
  }, []);

  useEffect(() => {
    carregarDados();

    window.addEventListener('perfilAtualizado', carregarDados);
    window.addEventListener('storage', carregarDados);

    return () => {
      window.removeEventListener('perfilAtualizado', carregarDados);
      window.removeEventListener('storage', carregarDados);
    };
  }, [carregarDados]);

  // LÓGICA DE FILTRAGEM
  const eventosFiltrados = eventos.filter(evento => {
    const categoriaEvento = evento.category?.toLowerCase() || '';
    
    if (filtroAtivo === 'todos') return true;
    
    if (filtroAtivo === 'recomendados') {
      if (!meusInteresses || meusInteresses.length === 0) return false;
      return meusInteresses.some(int => int.toLowerCase().trim() === categoriaEvento.trim());
    }
    
    return categoriaEvento === filtroAtivo.toLowerCase();
  });

  return (
    <main className="container">
      <div className="header-lista">
        <div>
          <h1 className="section-title">Eventos Disponíveis</h1>
          {filtroAtivo === 'recomendados' && (
            <p className="sub-filtro-aviso">Exibindo eventos baseados nos seus interesses ✨</p>
          )}
        </div>
        
        <div className="filtro-container">
          <Filter size={18} className="filter-icon" />
          <select 
            className="select-filtro"
            value={filtroAtivo}
            onChange={(e) => setFiltroAtivo(e.target.value)}
          >
            {meusInteresses.length > 0 && (
              <option value="recomendados">⭐ Para Você</option>
            )}
            <option value="todos">Todos os Eventos</option>
            
            <optgroup label="Categorias">
              {categoriasDisponiveis.map(cat => (
                <option key={cat} value={cat}>
                  {cat.toUpperCase()}
                </option>
              ))}
            </optgroup>
          </select>
        </div>
      </div>

      <div className="events-grid full-list">
        {eventosFiltrados.length > 0 ? (
          eventosFiltrados.map(evento => (
            <Link to={`/evento/${evento.id}`} key={evento.id} className="card-link">
              <div className="card">
                <div className="card-header-info">
                  <p className="card-text">{evento.title}</p>
                  {evento.minister && <span className="minister-name">Por: {evento.minister}</span>}
                </div>
                
                <div className="card-footer-details">
                  <p className="event-loc">{evento.location}</p>
                  <div className="tags">
                    {evento.category && (
                      <span className="tag dynamic-tag">
                        {evento.category}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </Link>
          ))
        ) : (
          <div className="sem-eventos">
            {filtroAtivo === 'recomendados' && meusInteresses.length === 0 ? (
              <p>Você ainda não selecionou áreas de interesse no seu perfil.</p>
            ) : (
              <p>Nenhum evento encontrado nesta categoria.</p>
            )}
            <button onClick={() => setFiltroAtivo('todos')} className="btn-limpar-filtro">
              Ver todos os eventos
            </button>
          </div>
        )}
      </div>
    </main>
  );
}

export default TodosEventos;