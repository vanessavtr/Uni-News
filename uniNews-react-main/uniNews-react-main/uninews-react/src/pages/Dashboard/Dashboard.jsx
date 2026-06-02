import React, { useState, useEffect } from 'react';
import { Users, Calendar, AlertCircle, BarChart3, Loader2, RefreshCw } from 'lucide-react';
import './Dashboard.css';

function Dashboard() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Função que busca dados de forma segura
  const getDadosSalvos = () => {
    const cached = localStorage.getItem('dash_data_cache');
    return cached ? JSON.parse(cached) : {
      alunosAtivos: 0,
      eventosCriados: 0,
      avisosMural: 0,
      categorias: []
    };
  };

  const [dados, setDados] = useState(getDadosSalvos);

  const buscarDadosDoServidor = async (isManual = false) => {
    if (isManual) setLoading(true);
    
    try {
      const response = await fetch('http://localhost:5084/api');
      if (!response.ok) throw new Error('Servidor offline');
      
      const data = await response.json();
      setDados(data);
      localStorage.setItem('dash_data_cache', JSON.stringify(data));
      setError(null);
    } catch (err) {
      console.warn("API indisponível, mantendo dados do localStorage.");
      // Se deu erro, garantimos que pelo menos o que estava no cache continue lá
      setError("Servidor offline. Exibindo dados locais.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Carrega o que já está salvo no localStorage imediatamente
    setDados(getDadosSalvos());
    
    // Tenta atualizar em background
    buscarDadosDoServidor(false);
  }, []);

  return (
    <main className="container">
      <div className="header-flex" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 className="section-title">Painel Administrativo UniNews</h1>
        <button 
          onClick={() => buscarDadosDoServidor(true)} 
          className="btn-refresh"
          disabled={loading}
        >
          {loading ? <Loader2 className="spin" size={16} /> : <RefreshCw size={16} />} 
          Atualizar
        </button>
      </div>
      
      {error && <p className="error-msg" style={{color: '#d9534f', marginBottom: '1rem'}}>{error}</p>}

      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-icon blue"><Users /></div>
          <div className="metric-info"><h3>{dados.alunosAtivos}</h3><p>Alunos Ativos</p></div>
        </div>
        <div className="metric-card">
          <div className="metric-icon green"><Calendar /></div>
          <div className="metric-info"><h3>{dados.eventosCriados}</h3><p>Eventos Criados</p></div>
        </div>
        <div className="metric-card">
          <div className="metric-icon orange"><AlertCircle /></div>
          <div className="metric-info"><h3>{dados.avisosMural}</h3><p>Avisos no Mural</p></div>
        </div>
      </div>

      <div className="dashboard-content-section">
        <div className="chart-box">
          <div className="chart-header"><BarChart3 size={20} /> <h3>Inscrições por Categoria</h3></div>
          <div className="bar-chart-pure-css">
            {dados.categorias && dados.categorias.length > 0 ? (
              dados.categorias.map((cat, index) => (
                <div key={index} className="bar-item">
                  <span className="label">{cat.nome}</span>
                  <div className={`bar ${cat.cor}`} style={{ width: `${cat.valor}%` }}>{cat.valor}%</div>
                </div>
              ))
            ) : (
              <p>Nenhuma categoria disponível.</p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

export default Dashboard;