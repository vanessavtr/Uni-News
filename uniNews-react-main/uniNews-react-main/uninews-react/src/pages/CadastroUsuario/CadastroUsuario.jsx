import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './CadastroUsuario.css';

function CadastroUsuario() {
  const navigate = useNavigate();
  const [tipo, setTipo] = useState('ALUNO');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [cursos, setCursos] = useState([]);
  const [dados, setDados] = useState({
    name: '',
    email: '',
    cpf: '',
    password: '',
    course: '',
    interests: [] // Adicionamos aqui o campo inicializado como array vazio
  });

  useEffect(() => {
    const cursosSalvos = JSON.parse(localStorage.getItem('uninews_cursos') || '[]');
    setCursos(cursosSalvos);
  }, []);

  const manipularMudanca = (e) => {
    const { name, value } = e.target;
    setDados(prev => ({ ...prev, [name]: value }));
  };

  const prosseguirParaInteresses = (e) => {
    e.preventDefault();

    if (dados.password !== confirmarSenha) {
      alert("As senhas não coincidem!");
      return;
    }

    const emailInstitucional = "@souunit.com.br";
    if (tipo === 'ALUNO' && !dados.email.toLowerCase().endsWith(emailInstitucional)) {
      alert(`Alunos devem usar o e-mail: ${emailInstitucional}`);
      return;
    }

    // Passamos o objeto completo, garantindo que 'interests' está presente
    navigate('/area-interesse', { 
      state: { 
        dadosUsuario: { ...dados, tipo, interests: [] } 
      } 
    });
  };

  return (
    <div className="cadastro-container">
      <div className="cadastro-box animar-entrada">
        <h2 className="titulo-cadastro">Crie sua conta no UniNews</h2>

        <div className="seletor-tipo">
          <button 
            type="button" 
            className={tipo === 'ALUNO' ? 'btn-tipo ativo' : 'btn-tipo'} 
            onClick={() => setTipo('ALUNO')}
          >
            Sou Aluno
          </button>
          <button 
            type="button" 
            className={tipo === 'VISITANTE' ? 'btn-tipo ativo' : 'btn-tipo'} 
            onClick={() => setTipo('VISITANTE')}
          >
            Sou Visitante
          </button>
        </div>

        <form onSubmit={prosseguirParaInteresses} className="form-dinamico">
          <div className="campo">
            <label>Nome Completo</label>
            <input type="text" name="name" placeholder="Digite seu nome" onChange={manipularMudanca} required />
          </div>

          <div className="linha-dupla">
            <div className="campo">
              <label>CPF</label>
              <input type="text" name="cpf" placeholder="000.000.000-00" onChange={manipularMudanca} required />
            </div>
            <div className="campo">
              <label>{tipo === 'ALUNO' ? 'E-mail Institucional' : 'E-mail Pessoal'}</label>
              <input type="email" name="email" placeholder="email@exemplo.com" onChange={manipularMudanca} required />
            </div>
          </div>

          {tipo === 'ALUNO' && (
            <div className="campo animar-entrada">
              <label>Curso</label>
              <select name="course" onChange={manipularMudanca} required>
                <option value="">Selecione seu curso...</option>
                {cursos.length > 0 ? (
                  cursos.map((curso, index) => (
                    <option key={index} value={curso}>{curso}</option>
                  ))
                ) : (
                  <option disabled>Nenhum curso disponível</option>
                )}
              </select>
            </div>
          )}

          <div className="linha-dupla">
            <div className="campo">
              <label>Senha</label>
              <input type="password" name="password" placeholder="••••••••" onChange={manipularMudanca} required />
            </div>
            <div className="campo">
              <label>Confirmar Senha</label>
              <input type="password" value={confirmarSenha} placeholder="••••••••" onChange={(e) => setConfirmarSenha(e.target.value)} required />
            </div>
          </div>

          <button type="submit" className="btn-finalizar">Próximo: Áreas de Interesse</button>
        </form>
      </div>
    </div>
  );
}

export default CadastroUsuario;