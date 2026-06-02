import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Trash2 } from 'lucide-react';
import './CriarAviso.css';

function CriarAviso() {
  const navigate = useNavigate();
  
  const [listaCategorias, setListaCategorias] = useState(['Palestra', 'Workshop', 'Geral', 'Oficina']);
  const [listaAreas, setListaAreas] = useState(['Tecnologia', 'Saúde', 'Direito']);
  const [novaCat, setNovaCat] = useState('');
  const [novaArea, setNovaArea] = useState('');

  const [aviso, setAviso] = useState({
    Title: '',
    Date: '',
    Time: '',
    Description: '',
    Category: 'Geral',
    Area: 'Tecnologia',
    Link: '' // Campo de link adicionado
  });

  useEffect(() => {
    const catsSalvas = JSON.parse(localStorage.getItem('config_categorias_avisos'));
    const areasSalvas = JSON.parse(localStorage.getItem('config_areas_avisos'));
    if (catsSalvas) setListaCategorias(catsSalvas);
    if (areasSalvas) setListaAreas(areasSalvas);
  }, []);

  const adicionarTag = (tipo) => {
    if (tipo === 'cat' && novaCat.trim()) {
      const novaLista = [...listaCategorias, novaCat.trim()];
      setListaCategorias(novaLista);
      localStorage.setItem('config_categorias_avisos', JSON.stringify(novaLista));
      setNovaCat('');
    } else if (tipo === 'area' && novaArea.trim()) {
      const novaLista = [...listaAreas, novaArea.trim()];
      setListaAreas(novaLista);
      localStorage.setItem('config_areas_avisos', JSON.stringify(novaLista));
      setNovaArea('');
    }
  };

  const removerTag = (tipo, index) => {
    const confirmacao = window.confirm("Remover esta opção afetará novos cadastros. Continuar?");
    if (!confirmacao) return;

    if (tipo === 'cat') {
      const novaLista = listaCategorias.filter((_, i) => i !== index);
      setListaCategorias(novaLista);
      localStorage.setItem('config_categorias_avisos', JSON.stringify(novaLista));
    } else {
      const novaLista = listaAreas.filter((_, i) => i !== index);
      setListaAreas(novaLista);
      localStorage.setItem('config_areas_avisos', JSON.stringify(novaLista));
    }
  };

  const manipularMudanca = (e) => {
    const { name, value } = e.target;
    setAviso({ ...aviso, [name]: value });
  };

  const salvarAviso = (e) => {
    e.preventDefault();
    const avisosExistentes = JSON.parse(localStorage.getItem('avisos_uninews')) || [];
    const novoAviso = { 
      ...aviso, 
      id: Date.now(),
      tipo: "NOVO",
      classe: "tipo-novo" 
    };
    localStorage.setItem('avisos_uninews', JSON.stringify([novoAviso, ...avisosExistentes]));
    alert("Notícia publicada com sucesso!");
    navigate('/avisos');
  };

  return (
    <div className="criar-aviso-container">
      <div className="aviso-layout-grid">
        
        <aside className="tags-management-section">
          <div className="tag-box">
            <h3><Plus size={18} /> Categorias</h3>
            <div className="tag-input-group">
              <input value={novaCat} onChange={(e) => setNovaCat(e.target.value)} placeholder="Nova..." />
              <button type="button" onClick={() => adicionarTag('cat')} className="btn-add-tag"><Plus size={16} /></button>
            </div>
            <div className="tag-list">
              {listaCategorias.map((cat, i) => (
                <div key={i} className="tag-item">
                  <span>{cat}</span>
                  <Trash2 size={14} onClick={() => removerTag('cat', i)} />
                </div>
              ))}
            </div>
          </div>

          <div className="tag-box">
            <h3><Plus size={18} /> Áreas de Interesse</h3>
            <div className="tag-input-group">
              <input value={novaArea} onChange={(e) => setNovaArea(e.target.value)} placeholder="Nova área..." />
              <button type="button" onClick={() => adicionarTag('area')} className="btn-add-tag blue"><Plus size={16} /></button>
            </div>
            <div className="tag-list">
              {listaAreas.map((area, i) => (
                <div key={i} className="tag-item">
                  <span>{area}</span>
                  <Trash2 size={14} onClick={() => removerTag('area', i)} />
                </div>
              ))}
            </div>
          </div>
        </aside>

        <main className="criar-aviso-box">
          <h2 className="form-title">Publicar Notícia</h2>
          <form onSubmit={salvarAviso} className="form-aviso">
            <div className="campo-aviso">
              <label>Título da Notícia</label>
              <input type="text" name="Title" placeholder="Ex: Workshop de React" onChange={manipularMudanca} required />
            </div>

            <div className="linha-dupla-aviso">
              <div className="campo-aviso">
                <label>Área de Interesse</label>
                <select name="Area" value={aviso.Area} onChange={manipularMudanca}>
                  {listaAreas.map(a => <option key={a} value={a}>{a}</option>)}
                </select>
              </div>
              <div className="campo-aviso">
                <label>Categoria</label>
                <select name="Category" value={aviso.Category} onChange={manipularMudanca}>
                  {listaCategorias.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>

            <div className="linha-dupla-aviso">
              <div className="campo-aviso">
                <label>Data</label>
                <input type="date" name="Date" onChange={manipularMudanca} required />
              </div>
              <div className="campo-aviso">
                <label>Hora</label>
                <input type="time" name="Time" onChange={manipularMudanca} required />
              </div>
            </div>

            {/* Novo Campo de Link */}
            <div className="campo-aviso">
              <label>Link Externo (Opcional)</label>
              <input type="url" name="Link" placeholder="https://exemplo.com" onChange={manipularMudanca} />
            </div>

            <div className="campo-aviso">
              <label>Descrição Detalhada</label>
              <textarea name="Description" placeholder="Descreva os detalhes da notícia..." onChange={manipularMudanca} required />
            </div>

            <div className="botoes-container-final">
              <button type="button" className="btn-cancelar-aviso" onClick={() => navigate('/avisos')}>Cancelar</button>
              <button type="submit" className="btn-publicar-aviso">Publicar Agora</button>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
}

export default CriarAviso;