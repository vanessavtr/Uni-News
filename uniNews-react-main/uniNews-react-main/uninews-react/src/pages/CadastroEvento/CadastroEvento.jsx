import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Trash2, Tag, Calendar, MapPin, User, AlignLeft, Bookmark } from 'lucide-react';
import './CadastroEvento.css';

function CadastroEvento({ tipo }) {
  const navigate = useNavigate();
  
  // Estados para Categorias
  const [categorias, setCategorias] = useState([]);
  const [novaCategoria, setNovaCategoria] = useState('');
  
  // Estados para Áreas de Interesse
  const [areas, setAreas] = useState([]);
  const [novaArea, setNovaArea] = useState('');

  const [formData, setFormData] = useState({
    title: '', area: '', category: '', description: '',
    minister: '', date: '', time: '', location: ''
  });

  useEffect(() => {
    // Carrega Categorias
    const catsSalvas = JSON.parse(localStorage.getItem('categorias_app')) || ['Palestra', 'Workshop', 'Geral'];
    setCategorias(catsSalvas);
    
    // Carrega Áreas de Interesse
    const areasSalvas = JSON.parse(localStorage.getItem('areas_interesse_app')) || ['Tecnologia', 'Saúde', 'Direito', 'Psicologia'];
    setAreas(areasSalvas);

    // Define padrões iniciais
    setFormData(prev => ({ 
      ...prev, 
      category: catsSalvas[0] || '', 
      area: areasSalvas[0] || '' 
    }));
  }, []);

  // Funções de Gerenciamento (Categorias)
  const handleAddCategoria = () => {
    if (novaCategoria.trim() && !categorias.includes(novaCategoria)) {
      const novas = [...categorias, novaCategoria.trim()];
      setCategorias(novas);
      localStorage.setItem('categorias_app', JSON.stringify(novas));
      setNovaCategoria('');
    }
  };

  const handleRemoveCategoria = (cat) => {
    if (window.confirm(`Excluir categoria "${cat}"?`)) {
      const novas = categorias.filter(c => c !== cat);
      setCategorias(novas);
      localStorage.setItem('categorias_app', JSON.stringify(novas));
    }
  };

  // Funções de Gerenciamento (Áreas)
  const handleAddArea = () => {
    if (novaArea.trim() && !areas.includes(novaArea)) {
      const novas = [...areas, novaArea.trim()];
      setAreas(novas);
      localStorage.setItem('areas_interesse_app', JSON.stringify(novas));
      setNovaArea('');
    }
  };

  const handleRemoveArea = (area) => {
    if (window.confirm(`Excluir área "${area}"?`)) {
      const novas = areas.filter(a => a !== area);
      setAreas(novas);
      localStorage.setItem('areas_interesse_app', JSON.stringify(novas));
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const novoEvento = {
      ...formData,
      id: Date.now(),
      tags: [formData.category.toLowerCase(), formData.area.toLowerCase()].filter(t => t !== '')
    };
    const eventosAtuais = JSON.parse(localStorage.getItem('eventos_custom') || '[]');
    localStorage.setItem('eventos_custom', JSON.stringify([...eventosAtuais, novoEvento]));
    alert("Publicado com sucesso!");
    navigate('/eventos');
  };

  return (
    <main className="container-cadastro-master">
      <div className="cadastro-layout">
        
        {/* SIDEBAR DE GESTÃO (CATEGORIAS E ÁREAS) */}
        <aside className="admin-sidebar">
          
          {/* Card Categorias */}
          <div className="admin-card">
            <div className="card-header">
              <Tag size={18} />
              <h3>Categorias</h3>
            </div>
            <div className="category-add-box">
              <input type="text" placeholder="Nova..." value={novaCategoria} onChange={(e) => setNovaCategoria(e.target.value)} />
              <button type="button" onClick={handleAddCategoria}><Plus size={16}/></button>
            </div>
            <div className="category-list-scroll">
              {categorias.map(cat => (
                <div key={cat} className="category-item-pill">
                  <span>{cat}</span>
                  <Trash2 size={13} onClick={() => handleRemoveCategoria(cat)} className="btn-del" />
                </div>
              ))}
            </div>
          </div>

          {/* Card Áreas de Interesse */}
          <div className="admin-card mt-20">
            <div className="card-header">
              <Bookmark size={18} />
              <h3>Áreas de Interesse</h3>
            </div>
            <div className="category-add-box">
              <input type="text" placeholder="Nova área..." value={novaArea} onChange={(e) => setNovaArea(e.target.value)} />
              <button type="button" onClick={handleAddArea} className="btn-area"><Plus size={16}/></button>
            </div>
            <div className="category-list-scroll">
              {areas.map(area => (
                <div key={area} className="category-item-pill area-pill">
                  <span>{area}</span>
                  <Trash2 size={13} onClick={() => handleRemoveArea(area)} className="btn-del" />
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* FORMULÁRIO PRINCIPAL */}
        <section className="form-main-content">
          <header className="form-header">
            <h1 className="form-title">Configurar Publicação</h1>
            <p className="form-subtitle">Defina os detalhes do evento para os estudantes.</p>
          </header>

          <form className="form-grid" onSubmit={handleSubmit}>
            <div className="input-block full">
              <label><AlignLeft size={16}/> Título do Evento</label>
              <input type="text" name="title" required onChange={handleChange} placeholder="Ex: Simpósio de Inovação" />
            </div>

            <div className="input-group-row">
              <div className="input-block">
                <label>Área de Interesse</label>
                <select name="area" value={formData.area} onChange={handleChange} required>
                  {areas.map(area => (
                    <option key={area} value={area}>{area}</option>
                  ))}
                </select>
              </div>

              <div className="input-block">
                <label>Categoria</label>
                <select name="category" value={formData.category} onChange={handleChange} required>
                  {categorias.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="input-block full">
              <label>Descrição</label>
              <textarea name="description" rows="3" onChange={handleChange} placeholder="Conte mais sobre o evento..."></textarea>
            </div>

            <div className="input-block full">
              <label><User size={16}/> Responsável / Ministrante</label>
              <input type="text" name="minister" onChange={handleChange} placeholder="Quem conduzirá?" />
            </div>

            <div className="input-group-row">
              <div className="input-block">
                <label><Calendar size={16}/> Data</label>
                <input type="date" name="date" onChange={handleChange} required />
              </div>
              <div className="input-block">
                <label>Horário</label>
                <input type="time" name="time" onChange={handleChange} required />
              </div>
            </div>

            <div className="input-block full">
              <label><MapPin size={16}/> Localização</label>
              <input type="text" name="location" onChange={handleChange} placeholder="Bloco, Sala ou Link" />
            </div>

            <div className="form-footer-btns">
              <button type="button" className="btn-secondary" onClick={() => navigate(-1)}>Cancelar</button>
              <button type="submit" className="btn-primary">Finalizar e Publicar</button>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}

export default CadastroEvento;