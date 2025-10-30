import React, { useState } from "react";
import "./uploadDeimagem.css";

export default function UploadDeImagem() {
  const [fileName, setFileName] = useState("Nenhum arquivo selecionado");

  const handleFileChange = (event) => {
    if (event.target.files.length > 0) {
      setFileName(event.target.files[0].name);
    } else {
      setFileName("Nenhum arquivo selecionado");
    }
  };

  return (
    <div className="page">
      <div className="container">
        <form className="form-grid">
          {/* Linha 1: Upload e Título */}
          <div className="form-row">
            <div className="form-group">
              <label>Upload de Imagem</label>
              <div className="upload-wrapper">
                <label htmlFor="upload" className="upload-display">
                  <span>{fileName}</span>
                  <button type="button">+</button>
                </label>
                <input
                  type="file"
                  id="upload"
                  accept="image/*"
                  onChange={handleFileChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="titulo">Título:</label>
              <input type="text" id="titulo" placeholder="Digite o título..." />
            </div>
          </div>

          {/* Linha 2: Categoria e Data */}
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="categoria">Categoria</label>
              <select id="categoria">
                <option value="">Selecione</option>
                <option>Notícia</option>
                <option>Atualização</option>
                <option>Evento</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="data">dd/mm/yy</label>
              <input type="date" id="data" />
            </div>
          </div>

          {/* Linha 3: Descrição */}
          <div className="form-group full-width">
            <label htmlFor="descricao">Descrição:</label>
            <textarea
              id="descricao"
              rows="4"
              placeholder="Digite a descrição..."
            ></textarea>
          </div>

          {/* Linha 4: Botões */}
          <div className="button-row">
            <button type="submit" className="salvar">
              Salvar
            </button>
            <button type="reset" className="cancelar">
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
