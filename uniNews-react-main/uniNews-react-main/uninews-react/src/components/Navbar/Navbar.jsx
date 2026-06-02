// src/components/Navbar/Navbar.jsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  User, LogOut, Settings, Calendar, ShieldCheck, 
  GraduationCap, Crown, PlusCircle, Edit3, BookOpen, LayoutDashboard 
} from 'lucide-react';
import './Navbar.css';

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [usuario, setUsuario] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [menuAberto, setMenuAberto] = useState(false);
  const [menuLoginAberto, setMenuLoginAberto] = useState(false);

  const carregarSessao = () => {
    const dadosAdmin = localStorage.getItem('admin_session');
    const dadosUsuario = localStorage.getItem('usuario_sessao');

    if (dadosAdmin) {
      setUsuario(JSON.parse(dadosAdmin));
      setIsAdmin(true);
    } else if (dadosUsuario) {
      setUsuario(JSON.parse(dadosUsuario));
      setIsAdmin(false);
    } else {
      setUsuario(null);
      setIsAdmin(false);
    }
  };

  useEffect(() => {
    carregarSessao();
    window.addEventListener('storage', carregarSessao);
    window.addEventListener('perfilAtualizado', carregarSessao);
    
    return () => {
      window.removeEventListener('storage', carregarSessao);
      window.removeEventListener('perfilAtualizado', carregarSessao);
    };
  }, [location]);

  const lidarLogout = () => {
    localStorage.removeItem('usuarioLogado');
    localStorage.removeItem('usuario_sessao');
    localStorage.removeItem('admin_session');
    setUsuario(null);
    setIsAdmin(false);
    setMenuAberto(false);
    window.dispatchEvent(new Event('sessaoAlterada'));
    navigate('/login');
  };

  const nomeExibicao = usuario?.nome || usuario?.name || 'Usuário';
  const inicial = nomeExibicao.charAt(0).toUpperCase();

  return (
    <header className="navbar">
      <div className="logo">
        <Link to="/">
          <img src="/pictures/Identidade UniNews (3).png" alt="Logo UniNews" />
        </Link>
      </div>
      
      <nav className="nav-links">
        <Link to="/eventos">Eventos</Link>
        <Link to="/avisos">Notícias</Link>
        
       
        
        <div className="user-section">
          {/* ... restante do código permanece igual ... */}
          {usuario ? (
            <div className="profile-wrapper">
              <div 
                className={`user-avatar logged-in ${isAdmin ? 'admin-border' : ''}`} 
                onClick={() => setMenuAberto(!menuAberto)}
              >
                {isAdmin && <Crown className="crown-icon" size={16} />}
                {inicial}
              </div>
              {menuAberto && (
                <div className="profile-dropdown animar-dropdown">
                  <div className="dropdown-header">
                    <div className="header-info">
                        <strong>{nomeExibicao} {isAdmin && <span className="badge-adm">ADM</span>}</strong>
                        <span>{usuario.email}</span>
                    </div>
                  </div>
                  <hr />
                  {isAdmin ? (
                    <>
                      <Link to="/admin/criar-evento" className="dropdown-item" onClick={() => setMenuAberto(false)}><PlusCircle size={18} /> Cadastrar Evento</Link>
                      <Link to="/admin/editar-evento/:id" className="dropdown-item" onClick={() => setMenuAberto(false)}><Edit3 size={18} /> Editar Evento</Link>
                      <Link to="/admin/criar-aviso" className="dropdown-item" onClick={() => setMenuAberto(false)}><PlusCircle size={18} /> Cadastrar Notícia</Link>
                      <Link to="/admin/editar-aviso/" className="dropdown-item" onClick={() => setMenuAberto(false)}><Edit3 size={18} /> Editar Notícia</Link>
                      <Link to="/admin/gestao-cursos" className="dropdown-item" onClick={() => setMenuAberto(false)}><BookOpen size={18} /> Cadastrar e Editar Curso</Link>
                    </>
                  ) : (
                    <>
                      <Link to="/editar/perfil" className="dropdown-item" onClick={() => setMenuAberto(false)}><Settings size={18} /> Editar Perfil</Link>
                      <Link to="/eventos-inscritos" className="dropdown-item" onClick={() => setMenuAberto(false)}><Calendar size={18} /> Eventos Inscritos</Link>
                    </>
                  )}
                  <hr />
                  <button onClick={lidarLogout} className="btn-logout"><LogOut size={18} /> Sair da conta</button>
                </div>
              )}
            </div>
          ) : (
            <div className="profile-wrapper">
              <div className="user-avatar guest-avatar" onClick={() => setMenuLoginAberto(!menuLoginAberto)}>
                <img src="/pictures/Identidade UniNews (4).png" alt="Avatar Usuário" />
              </div>
              {menuLoginAberto && (
                <div className="profile-dropdown animar-dropdown">
                  <div className="dropdown-header"><strong>Acessar Portal</strong></div>
                  <hr />
                  <button className="dropdown-item" onClick={() => { navigate('/login-adm'); setMenuLoginAberto(false); }}><ShieldCheck size={20} color="#002d5f" /> Logar como Administrador</button>
                  <button className="dropdown-item" onClick={() => { navigate('/login'); setMenuLoginAberto(false); }}><GraduationCap size={20} color="#002d5f" /> Logar como Usuário</button>
                </div>
              )}
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;