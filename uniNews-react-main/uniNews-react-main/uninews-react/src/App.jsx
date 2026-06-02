// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Home from './pages/Home/Home';
import Login from './pages/Login/Login';
import CadastroUsuario from './pages/CadastroUsuario/CadastroUsuario';
import RecuperarSenha from './pages/RecuperarSenha/RecuperarSenha';
import TodosEventos from './pages/TodosEventos/TodosEventos';
import EventoDetalhes from './pages/EventoDetalhes/EventoDetalhes';
import Avisos from './pages/Avisos/Avisos';
import Dashboard from './pages/Dashboard/Dashboard';
import AreaAluno from './pages/AreaAluno/AreaAluno';
import EditarPerfil from './pages/EditarPerfil/EditarPerfil';
import CriarAviso from "./pages/CriarAviso/CriarAviso";
import EditarAviso from "./pages/EditarAviso/EditarAviso";
import AreaInteresse from "./pages/AreaInteresse/AreaInteresse";
import CadastroEvento from './pages/CadastroEvento/CadastroEvento';
import EditarEvento from './pages/EditarEvento/EditarEvento';
import AvisoDetalhes from './pages/AvisoDetalhes/AvisoDetalhes';
import EventosInscritos from './pages/EventosInscritos/EventosInscritos';
import LoginAdm from './pages/LoginAdm/LoginAdm';
import GestaoCursos from './pages/GestaoCursos/GestaoCursos';
import BotaoIA from './components/BotaoIA/BotaoIA';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        {/* Rotas Públicas */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro" element={<CadastroUsuario />} />
        <Route path="/area-interesse" element={<AreaInteresse />} />
        <Route path="/recuperar-senha" element={<RecuperarSenha />} />
        <Route path="/eventos" element={<TodosEventos />} />
        <Route path="/evento/:id" element={<EventoDetalhes />} />
        <Route path="/avisos" element={<Avisos />} />
        <Route path="/aviso/:id" element={<AvisoDetalhes />} />
        <Route path="/eventos-inscritos" element={<EventosInscritos />} />
        <Route path="/login-adm" element={<LoginAdm />} />

        {/* Rotas Administrativas */}
        
        <Route path="/admin/criar-evento" element={<CadastroEvento tipo="evento" />} />
        <Route path="/admin/criar-aviso" element={<CriarAviso />} />
        <Route path="/admin/gestao-cursos" element={<GestaoCursos />} />

        {/* Rotas de Edição */}
        <Route path="/admin/editar-aviso" element={<EditarAviso />} />
        <Route path="/admin/editar-aviso/:id" element={<EditarAviso />} />
        <Route path="/admin/editar-evento" element={<EditarEvento />} />
        <Route path="/admin/editar-evento/:id" element={<EditarEvento />} />

        {/* Rotas de Usuário */}
        <Route path="/aluno/agenda" element={<AreaAluno />} />
        <Route path="/editar/perfil" element={<EditarPerfil />} />
      </Routes>
      <BotaoIA />
    </Router>
  );
}

export default App;