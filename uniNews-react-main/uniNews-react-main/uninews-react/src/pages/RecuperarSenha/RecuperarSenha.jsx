import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './RecuperarSenha.css'; // O Vite vai achar agora que a pasta está no lugar certo

function RecuperarSenha() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [enviado, setEnviado] = useState(false);

  const lidarRecuperacao = (e) => {
    e.preventDefault();
    const usuarioSalvo = JSON.parse(localStorage.getItem('usuario_cadastrado'));

    if (usuarioSalvo && email === usuarioSalvo.email) {
      setEnviado(true);
    } else {
      alert("E-mail não encontrado em nossa base de dados.");
    }
  };

  return (
    <div className="login-page-container">
      <div className="login-container">
        

        <div className="login-card">
          {!enviado ? (
            <>
              <h1>Recuperar Senha</h1>
              <p className="helper-text" style={{ marginBottom: '20px' }}>
                Digite seu e-mail cadastrado para enviarmos um link de recuperação.
              </p>
              
              <form onSubmit={lidarRecuperacao} className="form-login-main">
                <div className="input-group-login">
                  <label>E-mail</label>
                  <input 
                    type="email" 
                    className="input-gray-round" 
                    placeholder="seu-email@souunit.com.br"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required 
                  />
                </div>
                
                <div className="login-actions">
                  <button type="submit" className="btn-login-submit">Enviar Link</button>
                  <p className="helper-text">
                    
                  </p>
                </div>
              </form>
            </>
          ) : (
            <div className="animar-entrada">
              <h2 style={{ color: '#82c435', marginBottom: '15px' }}>E-mail Enviado!</h2>
              <p className="helper-text" style={{ marginBottom: '25px' }}>
                Verifique sua caixa de entrada para redefinir sua senha.
              </p>
              <button onClick={() => navigate('/login')} className="btn-login-submit">
                Voltar para Login
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default RecuperarSenha;