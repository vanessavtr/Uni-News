import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Upload, Trash2, ArrowLeft } from 'lucide-react';
import './EditarConteudo.css';

function EditarConteudo({ tipo }) {
  const { id } = useParams(); // Pega o ID da URL se precisar carregar dados reais depois
  const navigate = useNavigate();

  // Valores simulados (Mock) baseados nos seus arquivos originais para preencher os campos
  const dadosIniciais = tipo === 'evento' ? {
    titulo: "Doações de sangue acontecendo na UNIT",
    descricao: "Na próxima semana a UNIT em parceria com o HEMOPE estará realizando doações de sangue dentro da instituição. Acontecerá das 08:00 as 12:00 e qualquer um pode participar e doar.",
    categoria: "saude",
    data: "2024-05-20"
  } : {
    titulo: "ProMAI (Programa de Mobilidade Acadêmica Internacional)",
    descricao: "Oportunidade de intercâmbio para alunos de graduação. Confira os países parceiros e os pré-requisitos para a bolsa de estudos internacional 2024.2.",
    categoria: "internacional",
    data: "2026-12-31"
  };

  const handleExcluir = () => {
    const confirmacao = window.confirm(`Tem certeza que deseja remover este ${tipo === 'evento' ? 'evento' : 'aviso'}?`);
    if (confirmacao) {
      alert(`${tipo === 'evento' ? 'Evento' : 'Aviso'} excluído com sucesso!`);
      navigate(tipo === 'evento' ? '/eventos' : '/avisos');
    }
  };

  return (
    <main className="container">
      <section className="cadastro-container-box">
        {/* Cabeçalho de Edição com botão de Excluir */}
        <div className="header-edicao-box">
          <h1 className="section-title">
            Editar {tipo === 'evento' ? 'Evento' : 'Aviso'} <span className="id-tag">#{id || '1'}</span>
          </h1>
          <button type="button" className="btn-excluir-conteudo" onClick={handleExcluir}>
            <Trash2 size={18} />
            {tipo === 'evento' ? 'Excluir Evento' : 'Remover Aviso'}
          </button>
        </div>
        
        <form className="form-conteudo" onSubmit={(e) => e.preventDefault()}>
          <div className="form-layout-split">
            {/* Lado Esquerdo: Upload / Imagem Atual */}
            <div className="upload-section-box preview-ativo">
              <label className="upload-label-box">
                <Upload size={32} />
                <span>Alterar Imagem Capa</span>
                <input type="file" hidden />
              </label>
              <div className="avatar-preview-text">Imagem atual salva no sistema</div>
            </div>

            {/* Lado Direito: Campos de texto pré-preenchidos */}
            <div className="fields-section">
              <div className="input-group-field">
                <label>Título Principal</label>
                <input 
                  type="text" 
                  defaultValue={dadosIniciais.titulo} 
                  placeholder={`Título do ${tipo}`} 
                />
              </div>

              <div className="input-group-field">
                <label>{tipo === 'evento' ? 'Descrição Detalhada' : 'Texto do Aviso'}</label>
                <textarea 
                  rows="6" 
                  defaultValue={dadosIniciais.descricao} 
                  placeholder="Escreva o texto descritivo aqui..."
                ></textarea>
              </div>

              <div className="form-row-split">
                <div className="input-group-field">
                  <label>Categoria</label>
                  <select defaultValue={dadosIniciais.categoria}>
                    {tipo === 'evento' ? (
                      <>
                        <option value="saude">Saúde</option>
                        <option value="ti">TI</option>
                        <option value="todos">Todos</option>
                      </>
                    ) : (
                      <>
                        <option value="academico">Acadêmico</option>
                        <option value="internacional">Internacional</option>
                        <option value="financeiro">Financeiro / Adm</option>
                        <option value="geral">Geral</option>
                      </>
                    )}
                  </select>
                </div>
                
                <div className="input-group-field">
                  <label>{tipo === 'evento' ? 'Data Original' : 'Data de Expiração'}</label>
                  <input type="date" defaultValue={dadosIniciais.data} />
                </div>
              </div>

              {/* Botões de Ação */}
              <div className="botoes-edicao-flex">
                <button 
                  type="button" 
                  className="btn-cancelar-edicao" 
                  onClick={() => navigate(-1)}
                >
                  Cancelar
                </button>
                <button type="submit" className="btn-salvar-edicao">
                  Salvar Alterações
                </button>
              </div>
            </div>
          </div>
        </form>
      </section>
    </main>
  );
}

export default EditarConteudo;