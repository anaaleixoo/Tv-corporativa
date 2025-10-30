import React from "react";
import "./configuraçoes.css";
import { FiSearch } from "react-icons/fi";

export default function CadastroTV() {
  return (
    <div className="tela-cadastro-tv">
      <header className="topo">
        <div className="logo">V<span>ORTEK</span></div>
        <div className="icones">
          <i className="fas fa-tv"></i>
          <i className="fas fa-clock"></i>
          <i className="fas fa-plus"></i>
          <i className="fas fa-book"></i>
        </div>
      </header>

      <main className="conteudo">
        <div className="campo">
          <label>Tempo de imagem</label>
          <input type="text" placeholder="" />
        </div>

        <div className="campo">
          <label>Cadastrar TV</label>
          <input type="text" placeholder="" />
        </div>

        <button className="botao">CADASTRAR</button>

        <div className="campo pesquisa">
          <label>Pesquisar TV</label>
          <div className="input-pesquisa">
            <input type="text" placeholder="" />
            <FiSearch className="icone-pesquisa" />
          </div>
        </div>
      </main>
    </div>
  );
}