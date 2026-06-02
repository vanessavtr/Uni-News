import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Login.css';

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  const lidarLogin = (e) => {
    e.preventDefault();

    // 1. BUSCA A LISTA DE USUÁRIOS
    const storageData = localStorage.getItem('users_db');
    const usuariosCadastrados = storageData ? JSON.parse(storageData) : [];
    
    // 2. TENTA ENCONTRAR O USUÁRIO PELO EMAIL
    const usuarioEncontrado = usuariosCadastrados.find(user => user.email === email);

    // 3. VALIDAÇÃO
    if (usuarioEncontrado && usuarioEncontrado.password === senha) {
      // SUCESSO! 
      localStorage.setItem('usuarioLogado', 'true');
      
      // Cria o objeto da sessão garantindo que os interesses sejam incluídos
      // Priorizamos 'interests' (padrão de cadastro) ou 'interesses' (se já existirem)
      const sessaoParaSalvar = {
        ...usuarioEncontrado,
        interesses: usuarioEncontrado.interests || usuarioEncontrado.interesses || []
      };

      localStorage.setItem('usuario_sessao', JSON.stringify(sessaoParaSalvar));

      alert(`Bem-vindo de volta, ${usuarioEncontrado.name}!`);
      navigate('/'); 
    } else {
      // ERRO!
      alert("E-mail ou senha incorretos. Verifique seus dados.");
    }
  };

  return (
    <div className="login-page-container">
      <div className="login-container">
        <div className="login-logo">
          <img src="/pictures/Identidade UniNews (3).png" alt="Logo UniNews" style={{ height: '100px' }} />
        </div>

        <div className="login-card animar-entrada">
          <h1>Para entrar, faça login.</h1>
          
          <form className="form-login-main" onSubmit={lidarLogin}>
            <div className="input-group-login">
              <label>E-mail</label>
              <input 
                type="email" 
                className="input-gray-round" 
                placeholder="nome@souunit.com.br" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="input-group-login">
              <label>Senha</label>
              <input 
                type="password" 
                className="input-gray-round" 
                placeholder="********" 
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                required
              />
            </div>

            <div className="login-support">
              <Link to="/recuperar-senha">Esqueceu a senha?</Link>           
            </div>

            <div className="login-actions">
              <button type="submit" className="btn-login-submit">Entrar</button>
              <p className="helper-text">
                Não tem login? cadastre-se <Link to="/cadastro">aqui</Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;