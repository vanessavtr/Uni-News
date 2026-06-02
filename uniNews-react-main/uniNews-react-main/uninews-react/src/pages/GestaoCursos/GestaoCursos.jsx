import React, { useState, useEffect } from 'react';
import { BookOpen, Plus, Trash2 } from 'lucide-react';
import './GestaoCursos.css';

function GestaoCursos() {
  const [cursos, setCursos] = useState([]);
  const [novoCurso, setNovoCurso] = useState('');

  // Carrega os cursos salvos ao iniciar a página
  useEffect(() => {
    const cursosSalvos = JSON.parse(localStorage.getItem('uninews_cursos') || '[]');
    setCursos(cursosSalvos);
  }, []);

  // Função para adicionar novo curso
  const handleAdicionar = (e) => {
    e.preventDefault();
    if (novoCurso.trim() === '') return;

    // Evita duplicados
    if (cursos.includes(novoCurso.trim())) {
      alert("Este curso já está cadastrado!");
      return;
    }

    const novaLista = [...cursos, novoCurso.trim()];
    atualizarLocalStorage(novaLista);
    setNovoCurso('');
  };

  // Função para deletar curso
  const handleDeletar = (nomeCurso) => {
    const novaLista = cursos.filter(curso => curso !== nomeCurso);
    atualizarLocalStorage(novaLista);
  };

  const atualizarLocalStorage = (lista) => {
    setCursos(lista);
    localStorage.setItem('uninews_cursos', JSON.stringify(lista));
  };

  return (
    <main className="container-gestao">
      <div className="card-gestao">
        <header className="header-gestao">
          <div className="titulo-grupo">
            <BookOpen size={24} color="#002d5f" />
            <h2>Cursos</h2>
          </div>
          <p>Gerencie os cursos que aparecerão no formulário de cadastro.</p>
        </header>

        <form className="form-adicionar" onSubmit={handleAdicionar}>
          <input 
            type="text" 
            placeholder="Nome do curso (Ex: Sistemas de Informação)..." 
            value={novoCurso}
            onChange={(e) => setNovoCurso(e.target.value)}
          />
          <button type="submit" className="btn-add">
            <Plus size={24} />
          </button>
        </form>

        <div className="lista-items">
          {cursos.length === 0 ? (
            <p className="msg-vazio">Nenhum curso cadastrado ainda.</p>
          ) : (
            cursos.map((curso, index) => (
              <div key={index} className="item-linha">
                <span>{curso}</span>
                <button 
                  className="btn-delete" 
                  onClick={() => handleDeletar(curso)}
                  title="Remover curso"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  );
}

export default GestaoCursos;