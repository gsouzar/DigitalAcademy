// remove_encomenda.js
document.addEventListener("DOMContentLoaded", function () {
  var tabela = document.querySelector("table");

  //Escuta o clique no botão de excluir
  tabela.addEventListener("click", function (event) {
    if (event.target.classList.contains("btn-excluir")) {
      //Adiciona o efeito na linha
      event.target.closest("tr").classList.add("fadeOut");

      //Atrasa a exclusão da linha para ver o efeito
      setTimeout(function () {
        //Exclui a linha clicada
        event.target.closest("tr").remove();
      }, 600);
    }
  });
});
