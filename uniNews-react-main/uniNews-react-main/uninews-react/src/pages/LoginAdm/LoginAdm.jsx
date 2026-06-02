// src/pages/LoginAdm/LoginAdm.jsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Mail, Lock, LogIn } from 'lucide-react';
import './LoginAdm.css';

function LoginAdm() {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    senha: ''
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    // Criamos o objeto de sessão unificado que o sistema inteiro reconhece
    const adminUser = {
      name: formData.nome,
      email: formData.email,
      tipo: 'ADMIN', // É este campo que libera o BotaoIA
      isLogged: true
    };

    // Salvamos em 'usuario_sessao' para unificar com o resto do sistema
    localStorage.setItem('usuario_sessao', JSON.stringify(adminUser));
    
    // Mantém admin_session para compatibilidade com outros componentes
    localStorage.setItem('admin_session', JSON.stringify(adminUser));
    
    // DISPARA O EVENTO: Faz o BotaoIA aparecer instantaneamente
    window.dispatchEvent(new Event('sessaoAlterada'));
    
    alert(`Bem-vindo, ${formData.nome}! Login administrativo realizado.`);
    
    // Redireciona para o dashboard administrativo
    navigate('/'); 
  };

  return (
    <main className="container-login-adm">
      <div className="login-card">
        <header className="login-header">
          <div className="logo-placeholder">
            <span className="u-logo">U</span>
          </div>
          <h1>Painel Administrativo</h1>
          <p>Acesse para gerenciar eventos e notícias</p>
        </header>

        <form onSubmit={handleLogin} className="login-form">
          <div className="input-group">
            <label>Nome Completo</label>
            <div className="input-with-icon">
              <User size={20} />
              <input 
                type="text" 
                name="nome" 
                placeholder="Ex: Vanessa Vitória" 
                required 
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="input-group">
            <label>E-mail Institucional</label>
            <div className="input-with-icon">
              <Mail size={20} />
              <input 
                type="email" 
                name="email" 
                placeholder="nome@souunit.com.br" 
                required 
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="input-group">
            <label>Senha</label>
            <div className="input-with-icon">
              <Lock size={20} />
              <input 
                type="password" 
                name="senha" 
                placeholder="••••••••" 
                required 
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="esqueceu-senha">
            <Link to="/recuperar-senha" style={{ textDecoration: 'none', color: 'inherit' }}>
              Esqueceu sua senha?
            </Link>
          </div>

          <button type="submit" className="btn-login-adm">
            Entrar no Painel <LogIn size={20} />
          </button>
        </form>
      </div>
    </main>
  );
}

export default LoginAdm;