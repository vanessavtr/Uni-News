import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Calendar, CheckCircle, MapPin, User, ArrowLeft, Clock, Info } from 'lucide-react';
import './EventoDetalhes.css';

function EventoDetalhes() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [evento, setEvento] = useState(null);
  const [inscrito, setInscrito] = useState(false);

  useEffect(() => {
    // Carrega o evento
    const salvos = JSON.parse(localStorage.getItem('eventos_custom') || '[]');
    const eventoEncontrado = salvos.find(ev => ev.id === parseInt(id));
    
    if (eventoEncontrado) {
      setEvento(eventoEncontrado);
      
      // Verifica se o usuário já está inscrito
      const inscricoes = JSON.parse(localStorage.getItem('inscricoes') || '[]');
      setInscrito(inscricoes.includes(parseInt(id)));
    }
  }, [id]);

  const handleInscricao = () => {
    // 1. Verificação de segurança (Muro de bloqueio)
    const sessaoRaw = localStorage.getItem('usuario_sessao');
    let usuarioLogado = null;

    try {
      if (sessaoRaw && sessaoRaw !== "null" && sessaoRaw !== "undefined") {
        usuarioLogado = JSON.parse(sessaoRaw);
      }
    } catch (e) {
      usuarioLogado = null;
    }

    if (!usuarioLogado || Object.keys(usuarioLogado).length === 0) {
      alert("⚠️ Você precisa estar logado para se inscrever nos eventos!");
      navigate('/login');
      return; // Interrompe a função aqui, impedindo a inscrição
    }

    // 2. Lógica de inscrição (apenas se estiver logado)
    const inscricoesAtuais = JSON.parse(localStorage.getItem('inscricoes') || '[]');
    let novasInscricoes;

    if (inscrito) {
      // Cancela inscrição
      novasInscricoes = inscricoesAtuais.filter(itemId => itemId !== parseInt(id));
    } else {
      // Adiciona inscrição
      novasInscricoes = [...inscricoesAtuais, parseInt(id)];
    }

    localStorage.setItem('inscricoes', JSON.stringify(novasInscricoes));
    setInscrito(!inscrito);
  };

  if (!evento) {
    return (
      <main className="container-detalhes-clean">
        <div className="erro-container">
          <h2>Evento não encontrado</h2>
          <button onClick={() => navigate('/eventos')} className="btn-voltar-topo">
            Voltar para lista
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="container-detalhes-clean">
      <button onClick={() => navigate(-1)} className="btn-voltar-topo">
        <ArrowLeft size={18} /> Voltar para Eventos
      </button>

      <section className="evento-card-principal">
        <header className="evento-header-clean">
          <div className="tags-superiores">
            <span className="tag-area">{evento.area}</span>
            <span className="tag-categoria">{evento.category}</span>
          </div>
          <h1>{evento.title}</h1>
        </header>

        <div className="evento-corpo">
          <div className="secao-descricao">
            <h3><Info size={20} /> Sobre o Evento</h3>
            <p>{evento.description || "Nenhuma descrição detalhada fornecida para este evento."}</p>
          </div>

          <div className="detalhes-grid-clean">
            <div className="detalhe-card">
              <User size={20} className="icon-blue" />
              <div className="detalhe-texto">
                <small>Ministrante</small>
                <strong>{evento.minister || "A definir"}</strong>
              </div>
            </div>

            <div className="detalhe-card">
              <MapPin size={20} className="icon-blue" />
              <div className="detalhe-texto">
                <small>Localização</small>
                <strong>{evento.location}</strong>
              </div>
            </div>

            <div className="detalhe-card">
              <Calendar size={20} className="icon-blue" />
              <div className="detalhe-texto">
                <small>Data</small>
                <strong>{evento.date}</strong>
              </div>
            </div>

            <div className="detalhe-card">
              <Clock size={20} className="icon-blue" />
              <div className="detalhe-texto">
                <small>Horário</small>
                <strong>{evento.time}</strong>
              </div>
            </div>
          </div>

          <div className="acao-confirmacao">
            <button 
              className={`btn-confirmar-presenca ${inscrito ? 'confirmado' : ''}`}
              onClick={handleInscricao}
            >
              {inscrito ? (
                <> <CheckCircle size={22} /> Inscrição Confirmada </>
              ) : "Quero Participar"}
            </button>
            {inscrito && <p className="msg-sucesso">Você receberá os detalhes no seu e-mail acadêmico.</p>}
          </div>
        </div>
      </section>
    </main>
  );
}

export default EventoDetalhes;