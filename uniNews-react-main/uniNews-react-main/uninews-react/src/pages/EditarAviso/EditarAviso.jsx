import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Edit3, Trash2, XCircle, Save } from 'lucide-react';
import './EditarAviso.css';

function EditarAviso() {
  const navigate = useNavigate();
  const [listaNoticias, setListaNoticias] = useState([]);
  const [idSelecionado, setIdSelecionado] = useState('');
  const [listaCategorias, setListaCategorias] = useState([]);
  const [listaAreas, setListaAreas] = useState([]);

  const [aviso, setAviso] = useState({
    Title: '', Date: '', Time: '', Description: '', Category: '', Area: '', Link: ''
  });

  useEffect(() => {
    setListaNoticias(JSON.parse(localStorage.getItem('avisos_uninews')) || []);
    setListaCategorias(JSON.parse(localStorage.getItem('config_categorias_avisos')) || ['Palestra', 'Workshop', 'Geral', 'Oficina']);
    setListaAreas(JSON.parse(localStorage.getItem('config_areas_avisos')) || ['Tecnologia', 'Saúde', 'Direito']);
  }, []);

  const selecionarNoticia = (e) => {
    const id = e.target.value;
    setIdSelecionado(id);
    if (id) {
      const noticia = listaNoticias.find(a => a.id === parseInt(id));
      if (noticia) setAviso(noticia);
    } else {
      setAviso({ Title: '', Date: '', Time: '', Description: '', Category: '', Area: '', Link: '' });
    }
  };

  const manipularMudanca = (e) => {
    const { name, value } = e.target;
    setAviso({ ...aviso, [name]: value });
  };

  const atualizarNoticia = (e) => {
    e.preventDefault();
    const novaLista = listaNoticias.map(a => a.id === parseInt(idSelecionado) ? aviso : a);
    localStorage.setItem('avisos_uninews', JSON.stringify(novaLista));
    alert("Notícia atualizada com sucesso!");
    navigate('/avisos');
  };

  const excluirNoticia = () => {
    if (window.confirm("Tem certeza que deseja excluir esta notícia permanentemente?")) {
      const novaLista = listaNoticias.filter(a => a.id !== parseInt(idSelecionado));
      localStorage.setItem('avisos_uninews', JSON.stringify(novaLista));
      alert("Notícia excluída.");
      navigate('/avisos');
    }
  };

  return (
    <div className="admin-page-edit">
      <div className="admin-card-edit">
        <header className="admin-header-edit">
          <h1><Edit3 size={28} /> Painel de Edição</h1>
          <p>Selecione e modifique os detalhes de uma notícia publicada.</p>
        </header>
        
        <div className="selection-section-edit">
          <label>Qual notícia você deseja editar?</label>
          <select value={idSelecionado} onChange={selecionarNoticia}>
            <option value="">-- Selecione uma opção --</option>
            {listaNoticias.map(n => <option key={n.id} value={n.id}>{n.Title}</option>)}
          </select>
        </div>

        <form onSubmit={atualizarNoticia} className={`edit-form-container ${!idSelecionado ? 'is-disabled' : ''}`}>
          <div className="form-row-edit">
            <div className="field-group-edit">
              <label>Área de Interesse</label>
              <select name="Area" value={aviso.Area} onChange={manipularMudanca}>
                {listaAreas.map(a => <option key={a} value={a}>{a}</option>)}
              </select>
            </div>
            <div className="field-group-edit">
              <label>Categoria</label>
              <select name="Category" value={aviso.Category} onChange={manipularMudanca}>
                {listaCategorias.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>

          <div className="field-group-edit">
            <label>Título da Notícia</label>
            <input type="text" name="Title" value={aviso.Title} onChange={manipularMudanca} placeholder="Título atualizado" required />
          </div>

          <div className="field-group-edit">
            <label>Link Externo (Opcional)</label>
            <input type="url" name="Link" value={aviso.Link || ''} onChange={manipularMudanca} placeholder="https://exemplo.com" />
          </div>

          <div className="field-group-edit">
            <label>Descrição Detalhada</label>
            <textarea name="Description" value={aviso.Description} onChange={manipularMudanca} placeholder="Edite o conteúdo da notícia..." required />
          </div>
          
          <footer className="form-actions-edit">
            <button type="button" className="btn-action-delete" onClick={excluirNoticia}>
              <Trash2 size={18} /> Excluir
            </button>
            
            <div className="right-actions">
              <button type="button" className="btn-action-cancel" onClick={() => navigate('/avisos')}>
                <XCircle size={18} /> Cancelar
              </button>
              <button type="submit" className="btn-action-save">
                <Save size={18} /> Salvar Alterações
              </button>
            </div>
          </footer>
        </form>
      </div>
    </div>
  );
}

export default EditarAviso;