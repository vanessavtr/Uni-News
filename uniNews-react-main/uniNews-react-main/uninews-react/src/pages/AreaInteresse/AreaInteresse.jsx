import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './AreaInteresse.css'; 

function AreaInteresse() {
  const location = useLocation();
  const navigate = useNavigate();
  const dadosIniciais = location.state?.dadosUsuario;

  const [interesses, setInteresses] = useState([]);
  const [opcoesDinamicas, setOpcoesDinamicas] = useState([]);

  useEffect(() => {
    const eventosSalvos = JSON.parse(localStorage.getItem('eventos_custom') || '[]');
    
    const categoriasExistentes = eventosSalvos.reduce((acc, ev) => {
      if (ev.category) {
        const catFormatada = ev.category.trim().charAt(0).toUpperCase() + ev.category.trim().slice(1).toLowerCase();
        if (!acc.includes(catFormatada)) {
          acc.push(catFormatada);
        }
      }
      return acc;
    }, []);

    const opcoesFinais = categoriasExistentes.length > 0 
      ? categoriasExistentes 
      : ["Tecnologia", "Saúde", "Geral"];
      
    setOpcoesDinamicas(opcoesFinais.sort());
  }, []);

  const toggleInteresse = (item) => {
    setInteresses(prev => 
      prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]
    );
  };

  const finalizarCadastro = async () => {
    if (interesses.length === 0) {
      alert("Por favor, selecione ao menos uma área de interesse.");
      return;
    }

    // Estruturamos o payload garantindo que ele tenha tudo o que precisamos
    const payload = {
      ...dadosIniciais, // Copia nome, email, senha, cpf, tipo, etc.
      interests: interesses // Campo oficial de interesses
    };

    try {
      const response = await fetch('http://localhost:5084/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        alert("Cadastro UniNews finalizado com sucesso!");
        navigate('/login');
      } else {
        throw new Error("Erro no servidor");
      }
    } catch (error) {
      console.warn("API offline. Salvando no LocalStorage...");
      
      const usuariosLocais = JSON.parse(localStorage.getItem('users_db') || '[]');
      usuariosLocais.push(payload); // Salva o objeto completo com 'interests'
      
      localStorage.setItem('users_db', JSON.stringify(usuariosLocais));
      
      alert("Servidor API offline. Seu cadastro foi salvo localmente.");
      navigate('/login');
    }
  };

  if (!dadosIniciais) {
    return (
      <div className="cadastro-container">
        <div className="cadastro-box">
          <p>Sessão inválida. Por favor, inicie o cadastro novamente.</p>
          <button className="btn-voltar" onClick={() => navigate('/cadastro')}>Voltar</button>
        </div>
      </div>
    );
  }

  return (
    <div className="cadastro-container">
      <div className="cadastro-box animar-entrada">
        <h2 className="titulo-cadastro">Quase lá!</h2>
        <p className="subtitulo-interesses">Selecione seus interesses para personalizar sua vitrine de notícias.</p>

        <div className="grade-interesses">
          {opcoesDinamicas.map(item => (
            <button
              key={item}
              type="button"
              className={`btn-interesse ${interesses.includes(item) ? 'selecionado' : ''}`}
              onClick={() => toggleInteresse(item)}
            >
              {item}
              {interesses.includes(item) && <span className="check-badge">✓</span>}
            </button>
          ))}
        </div>

        <div className="acoes-cadastro">
          <button className="btn-voltar" onClick={() => navigate(-1)}>Voltar</button>
          <button 
            className={`btn-finalizar ${interesses.length === 0 ? 'desativado' : ''}`}
            onClick={finalizarCadastro}
            disabled={interesses.length === 0}
          >
            Concluir Cadastro
          </button>
        </div>
      </div>
    </div>
  );
}

export default AreaInteresse;