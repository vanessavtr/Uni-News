import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, BookOpen, Heart, Save, ArrowLeft, Lock, Mail, Fingerprint } from 'lucide-react';
import './EditarPerfil.css';

function EditarPerfil() {
  const navigate = useNavigate();
  
  const [dados, setDados] = useState({
    name: '',
    email: '',
    cpf: '',
    password: '',
    course: '',
    interests: [], // Mantemos como 'interests' para padronizar
    tipo: ''
  });

  const [novaSenha, setNovaSenha] = useState('');
  const [confirmarNovaSenha, setConfirmarNovaSenha] = useState('');
  const [categoriasSistema, setCategoriasSistema] = useState([]);
  const [cursosDisponiveis, setCursosDisponiveis] = useState([]);

  useEffect(() => {
    const sessaoAtiva = JSON.parse(localStorage.getItem('usuario_sessao'));
    if (!sessaoAtiva) {
      navigate('/login');
      return;
    }

    const usuariosDB = JSON.parse(localStorage.getItem('users_db') || '[]');
    const usuarioReal = usuariosDB.find(u => u.email === sessaoAtiva.email);
    
    // Garantimos que carregamos os dados do banco, incluindo interesses
    if (usuarioReal) setDados(usuarioReal);

    const cursosSalvos = JSON.parse(localStorage.getItem('uninews_cursos') || '[]');
    setCursosDisponiveis(cursosSalvos);

    const eventosSalvos = JSON.parse(localStorage.getItem('eventos_custom') || '[]');
    const categoriasAvisos = JSON.parse(localStorage.getItem('config_categorias_avisos') || '["GERAL", "TI", "SAUDE", "OFICINA"]');
    
    const catsEventos = eventosSalvos.map(ev => ev.category?.toUpperCase()).filter(Boolean);
    const todasCats = [...new Set([...catsEventos, ...categoriasAvisos.map(c => c.toUpperCase())])];
    
    setCategoriasSistema(todasCats);
  }, [navigate]);

  const manipularMudanca = (e) => {
    const { name, value } = e.target;
    setDados(prev => ({ ...prev, [name]: value }));
  };

  const alternarInteresse = (cat) => {
    setDados(prev => {
      const currentInterests = prev.interests || [];
      const novosInteresses = currentInterests.includes(cat)
        ? currentInterests.filter(i => i !== cat)
        : [...currentInterests, cat];
      return { ...prev, interests: novosInteresses };
    });
  };

  const salvarPerfil = (e) => {
    e.preventDefault();

    // Validação de senha
    let senhaFinal = dados.password;
    if (novaSenha !== '') {
      if (novaSenha !== confirmarNovaSenha) {
        alert("As novas senhas não coincidem!");
        return;
      }
      senhaFinal = novaSenha;
    }

    // Cria o objeto final com os dados atualizados
    const usuarioAtualizado = { 
      ...dados, 
      password: senhaFinal 
    };

    // 1. Atualiza no banco de usuários
    const usuariosDB = JSON.parse(localStorage.getItem('users_db') || '[]');
    const novaListaDB = usuariosDB.map(u => u.email === dados.email ? usuarioAtualizado : u);
    
    localStorage.setItem('users_db', JSON.stringify(novaListaDB));
    
    // 2. Atualiza a sessão atual
    localStorage.setItem('usuario_sessao', JSON.stringify(usuarioAtualizado));

    // 3. Dispara eventos para outras páginas (Navbar e TodosEventos) reagirem
    window.dispatchEvent(new Event('perfilAtualizado'));
    window.dispatchEvent(new Event('storage')); 

    alert("Perfil atualizado com sucesso!");
    navigate('/');
  };

  const inicial = dados.name ? dados.name.charAt(0).toUpperCase() : (dados.email ? dados.email.charAt(0).toUpperCase() : '?');

  return (
    <div className="perfil-edit-wrapper">
      <div className="perfil-card-main animar-entrada">
        <button type="button" className="btn-voltar-topo" onClick={() => navigate(-1)}>
          <ArrowLeft size={18} /> Voltar
        </button>

        <header className="perfil-identidade">
          <div className="avatar-circulo-grande">{inicial}</div>
          <div className="info-user-header">
            <h1>{dados.name || 'Usuário'}</h1>
            <span className="tag-tipo-user">{dados.tipo || 'USUÁRIO'}</span>
          </div>
        </header>

        <form onSubmit={salvarPerfil} className="perfil-form-corpo">
          <div className="perfil-section">
            <h3><User size={18} /> Dados Pessoais</h3>
            <div className="campo-input">
              <label>Nome Completo</label>
              <input type="text" name="name" value={dados.name} onChange={manipularMudanca} required />
            </div>

            <div className="linha-inputs">
              <div className="campo-input">
                <label><Fingerprint size={14}/> CPF</label>
                <input type="text" value={dados.cpf} disabled className="input-bloqueado" />
              </div>
              <div className="campo-input">
                <label><Mail size={14}/> E-mail Institucional</label>
                <input type="email" value={dados.email} disabled className="input-bloqueado" />
              </div>
            </div>
          </div>

          <div className="perfil-section">
            <h3><BookOpen size={18} /> Acadêmico</h3>
            <div className="campo-input">
              <label>Seu Curso</label>
              <select name="course" value={dados.course || ""} onChange={manipularMudanca} required>
                <option value="" disabled>Selecione seu curso...</option>
                {cursosDisponiveis.map((curso, index) => (
                  <option key={index} value={curso}>{curso}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="perfil-section">
            <h3><Lock size={18} /> Alterar Senha</h3>
            <div className="linha-inputs">
              <div className="campo-input">
                <label>Nova Senha</label>
                <input type="password" placeholder="Nova senha" value={novaSenha} onChange={(e) => setNovaSenha(e.target.value)} />
              </div>
              <div className="campo-input">
                <label>Confirmar Senha</label>
                <input type="password" placeholder="Repita a nova senha" value={confirmarNovaSenha} onChange={(e) => setConfirmarNovaSenha(e.target.value)} />
              </div>
            </div>
          </div>

          <div className="perfil-section">
            <h3><Heart size={18} /> Áreas de Interesse</h3>
            <div className="grid-categorias-interesses">
              {categoriasSistema.map(cat => (
                <button 
                  key={cat} 
                  type="button" 
                  className={`btn-categoria-tag ${dados.interests?.includes(cat) ? 'ativa' : ''}`} 
                  onClick={() => alternarInteresse(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <button type="submit" className="btn-submit-perfil">
            <Save size={20} /> Salvar Alterações
          </button>
        </form>
      </div>
    </div>
  );
}

export default EditarPerfil;