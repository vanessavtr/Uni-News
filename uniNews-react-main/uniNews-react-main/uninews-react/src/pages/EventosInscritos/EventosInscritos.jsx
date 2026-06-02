import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, CheckCircle, XCircle, ArrowRight } from 'lucide-react';
import './EventosInscritos.css';

function EventosInscritos() {
  const [eventos, setEventos] = useState([]);
  const [confirmados, setConfirmados] = useState([]);

  // Mock de ID do usuário - facilite a troca para o ID real do Back-end depois
  const userId = "user_123"; 

  useEffect(() => {
    carregarDados();
  }, []);

  const carregarDados = () => {
    const todosEventos = JSON.parse(localStorage.getItem('eventos_custom') || '[]');
    const idsInscritos = JSON.parse(localStorage.getItem('inscricoes') || '[]');
    const relatorios = JSON.parse(localStorage.getItem('relatorios_eventos') || '{}');

    const filtrados = todosEventos.filter(ev => idsInscritos.includes(ev.id));
    setEventos(filtrados);

    const jaConfirmados = filtrados
      .filter(ev => relatorios[ev.id]?.presentes?.includes(userId))
      .map(ev => ev.id);
    setConfirmados(jaConfirmados);
  };

  const handleConfirmarPresenca = (eventoId) => {
    const relatorios = JSON.parse(localStorage.getItem('relatorios_eventos') || '{}');
    
    if (!relatorios[eventoId]) {
      relatorios[eventoId] = { inscritos: [], presentes: [] };
    }

    if (!relatorios[eventoId].presentes.includes(userId)) {
      relatorios[eventoId].presentes.push(userId);
    }

    localStorage.setItem('relatorios_eventos', JSON.stringify(relatorios));
    setConfirmados([...confirmados, eventoId]);
  };

  const handleCancelarInscricao = (eventoId) => {
    // 1. Remove da lista pessoal
    const inscricoes = JSON.parse(localStorage.getItem('inscricoes') || '[]');
    localStorage.setItem('inscricoes', JSON.stringify(inscricoes.filter(id => id !== eventoId)));

    // 2. Remove do relatório de presença
    const relatorios = JSON.parse(localStorage.getItem('relatorios_eventos') || '{}');
    if (relatorios[eventoId]) {
      relatorios[eventoId].presentes = relatorios[eventoId].presentes.filter(id => id !== userId);
      localStorage.setItem('relatorios_eventos', JSON.stringify(relatorios));
    }

    carregarDados();
  };

  return (
    <main className="container-inscritos">
      <header className="inscritos-header">
        <h1>Meus Eventos Inscritos</h1>
        <p>Gerencie suas participações e confirme sua presença nos eventos da UniNews.</p>
      </header>

      {eventos.length === 0 ? (
        <div className="vazio-container">
          <p>Você ainda não se inscreveu em nenhum evento.</p>
          <Link to="/eventos" className="btn-explorar">Explorar Eventos</Link>
        </div>
      ) : (
        <div className="lista-inscritos">
          {eventos.map(evento => (
            <div key={evento.id} className="card-inscrito">
              <div className="card-info">
                <span className="card-tag">{evento.area}</span>
                <h3>{evento.title}</h3>
                <div className="card-metas">
                  <span><Calendar size={14} /> {evento.date}</span>
                  <span><MapPin size={14} /> {evento.location}</span>
                </div>
              </div>

              <div className="card-acoes-grupo">
                {confirmados.includes(evento.id) ? (
                  <div className="badge-confirmado">
                    <CheckCircle size={18} /> Presença Confirmada
                  </div>
                ) : (
                  <button 
                    className="btn-acao-confirmar"
                    onClick={() => handleConfirmarPresenca(evento.id)}
                  >
                    Confirmar Presença
                  </button>
                )}
                
                <button 
                  className="btn-acao-cancelar"
                  onClick={() => handleCancelarInscricao(evento.id)}
                >
                  <XCircle size={16} /> Cancelar Inscrição
                </button>

                <Link to={`/evento/${evento.id}`} className="link-detalhes">
                  Ver Detalhes <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

export default EventosInscritos;