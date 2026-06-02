import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Edit3, ArrowLeft } from 'lucide-react';
import './EditarEvento.css';

function EditarEvento() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [listaEventos, setListaEventos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [areas, setAreas] = useState([]);
  
  const [formData, setFormData] = useState({
    title: '', area: '', category: '', description: '',
    minister: '', date: '', time: '', location: ''
  });

  useEffect(() => {
    const salvos = JSON.parse(localStorage.getItem('eventos_custom') || '[]');
    const catsSalvas = JSON.parse(localStorage.getItem('categorias_app')) || ['Palestra', 'Workshop', 'Geral'];
    const areasSalvas = JSON.parse(localStorage.getItem('areas_interesse_app')) || ['Tecnologia', 'Saúde', 'Direito'];
    
    setListaEventos(salvos);
    setCategorias(catsSalvas);
    setAreas(areasSalvas);

    if (id) {
      const eventoParaEditar = salvos.find(ev => ev.id === parseInt(id));
      if (eventoParaEditar) setFormData(eventoParaEditar);
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSalvar = (e) => {
    e.preventDefault();
    const salvos = JSON.parse(localStorage.getItem('eventos_custom') || '[]');
    const listaAtualizada = salvos.map(ev => 
      ev.id === parseInt(id) ? { ...formData, id: parseInt(id) } : ev
    );
    
    localStorage.setItem('eventos_custom', JSON.stringify(listaAtualizada));
    alert("Evento atualizado com sucesso!");
    navigate('/admin/editar-evento');
  };

  const handleExcluir = () => {
    if (window.confirm("Excluir este evento permanentemente?")) {
      const salvos = JSON.parse(localStorage.getItem('eventos_custom') || '[]');
      const novaLista = salvos.filter(ev => ev.id !== parseInt(id));
      localStorage.setItem('eventos_custom', JSON.stringify(novaLista));
      alert("Evento excluído!");
      navigate('/admin/editar-evento');
    }
  };

  if (!id) {
    return (
      <main className="container-editar">
        <section className="editar-box-full">
          <header className="header-edicao">
            <h1 className="section-title">Gerenciar Eventos</h1>
          </header>
          <div className="lista-selecao">
            {listaEventos.length > 0 ? listaEventos.map(ev => (
              <div key={ev.id} className="item-selecao" onClick={() => navigate(`/admin/editar-evento/${ev.id}`)}>
                <div className="info-evento">
                  <strong>{ev.title}</strong>
                  <span>{ev.date} • {ev.area}</span>
                </div>
                <Edit3 size={18} color="#002d5f" />
              </div>
            )) : <p className="aviso-vazio">Nenhum evento encontrado.</p>}
          </div>
          <button className="btn-cancelar" onClick={() => navigate('/eventos')} style={{width: '100%', marginTop: '20px'}}>
            Voltar para Vitrine
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="container-editar">
      <section className="editar-box-full">
        <div className="header-edicao">
            <div>
              <h1 className="section-title">Editando Evento</h1>
              <p className="subtitle-edicao">{formData.title}</p>
            </div>
            <button className="btn-trocar" onClick={() => navigate('/admin/editar-evento')}>Trocar Evento</button>
        </div>
        
        <form className="form-evento-dinamico" onSubmit={handleSalvar}>
          <div className="input-group-field">
            <label>Título do Evento</label>
            <input type="text" name="title" value={formData.title} onChange={handleChange} required />
          </div>

          <div className="form-row-split">
            <div className="input-group-field">
              <label>Área</label>
              <select name="area" value={formData.area} onChange={handleChange} required>
                {areas.map(a => <option key={a} value={a}>{a}</option>)}
              </select>
            </div>
            <div className="input-group-field">
              <label>Categoria</label>
              <select name="category" value={formData.category} onChange={handleChange} required>
                {categorias.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>

          <div className="input-group-field">
            <label>Descrição</label>
            <textarea name="description" rows="4" value={formData.description} onChange={handleChange}></textarea>
          </div>

          <div className="form-row-split">
            <div className="input-group-field">
              <label>Data</label>
              <input type="date" name="date" value={formData.date} onChange={handleChange} required />
            </div>
            <div className="input-group-field">
              <label>Horário</label>
              <input type="time" name="time" value={formData.time} onChange={handleChange} required />
            </div>
          </div>

          <div className="form-acoes-editar">
            <button type="button" className="btn-excluir-evento" onClick={handleExcluir}>Excluir Evento</button>
            <div className="grupo-botoes-direita">
              <button type="button" className="btn-cancelar" onClick={() => navigate('/admin/editar-evento')}>Cancelar</button>
              <button type="submit" className="btn-salvar-edicao">Salvar Alterações</button>
            </div>
          </div>
        </form>
      </section>
    </main>
  );
}

export default EditarEvento;