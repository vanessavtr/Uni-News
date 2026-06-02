import React from 'react';
import { Award, CheckCircle } from 'lucide-react';
import './AreaAluno.css';

function AreaAluno() {
  return (
    <main className="container">
      <div className="aluno-profile-header">
        <h1>Olá, Victor Hugo</h1>
        <p>Seu espaço de engajamento e horas complementares</p>
      </div>

      <div className="hours-dashboard">
        <div className="hours-card">
          <Award size={36} color="#002d5f" />
          <div>
            <h2>18 Horas</h2>
            <p>Acumuladas este semestre</p>
          </div>
        </div>
      </div>

      <h2 className="section-title">Minha Agenda (Eventos Confirmados)</h2>
      <div className="my-events-list">
        <div className="my-event-item">
          <CheckCircle color="#2b8a3e" />
          <div className="me-info">
            <h4>Doação de Sangue UNIT</h4>
            <p>Data: 20/05/2026 | Carga Horária: 4h</p>
          </div>
          <span className="status-badge">Confirmado</span>
        </div>
      </div>
    </main>
  );
}

export default AreaAluno;