// src/components/BotaoIA/BotaoIA.jsx
import React, { useState, useEffect } from 'react';
import { X, Send, Bot } from 'lucide-react';
import './BotaoIA.css';

function BotaoIA() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [historico, setHistorico] = useState([]);

  useEffect(() => {
    // Função atualizada para verificar se existe uma sessão de admin
    const verificarSessao = () => {
      const dadosAdmin = localStorage.getItem('admin_session');
      
      // O Botão IA só aparece se houver dados em 'admin_session'
      setIsAdmin(!!dadosAdmin);
    };

    verificarSessao();

    // Escuta eventos personalizados disparados pelo login/logout
    window.addEventListener('sessaoAlterada', verificarSessao);
    window.addEventListener('storage', verificarSessao);

    return () => {
      window.removeEventListener('sessaoAlterada', verificarSessao);
      window.removeEventListener('storage', verificarSessao);
    };
  }, []);

  // Se não for admin, não renderiza nada
  if (!isAdmin) return null;

  const handleEnviar = async () => {
    if (!input.trim()) return;

    const novaMensagem = { role: 'user', content: input };
    setHistorico([...historico, novaMensagem]);
    setInput('');

    try {
      const response = await fetch('http://localhost:5084/api/ia/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: input })
      });
      const data = await response.json();
      setHistorico(prev => [...prev, { role: 'bot', content: data.resultado }]);
    } catch (err) {
      setHistorico(prev => [...prev, { role: 'bot', content: 'Erro ao conectar com o servidor.' }]);
    }
  };

  return (
    <div className="ia-wrapper">
      {!isOpen && (
        <button className="btn-flutuante-ia" onClick={() => setIsOpen(true)}>
          <Bot size={28} />
        </button>
      )}

      {isOpen && (
        <div className="janela-chat-ia animar-entrada">
          <div className="chat-header">
            <span><Bot size={20} /> UniNews Admin AI</span>
            <button onClick={() => setIsOpen(false)}><X size={20} /></button>
          </div>
          
          <div className="chat-body">
            {historico.length === 0 && (
              <p style={{textAlign: 'center', color: '#888', marginTop: '20px'}}>
                Olá Admin! Como posso ajudar com os relatórios hoje?
              </p>
            )}
            {historico.map((m, i) => (
              <div key={i} className={`balao ${m.role}`}>{m.content}</div>
            ))}
          </div>

          <div className="chat-footer">
            <input 
              value={input} 
              onChange={(e) => setInput(e.target.value)}
              placeholder="Peça um relatório..."
              onKeyPress={(e) => e.key === 'Enter' && handleEnviar()}
            />
            <button onClick={handleEnviar}><Send size={18} /></button>
          </div>
        </div>
      )}
    </div>
  );
}

export default BotaoIA;