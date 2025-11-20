document.addEventListener("DOMContentLoaded", function () {
  var botaoAdicionar = document.querySelector("#adicionar-encomenda");

  botaoAdicionar.addEventListener("click", function (event) {
    event.preventDefault();

    //Captura o formulário
    var form = document.querySelector("#form-adiciona");

    //Captura a nova encomenda
    var novaEncomenda = obtemEncomenda(form);

    //Insere a encomenda na tabela
    addEncomendaTabela(novaEncomenda);

    //Limpa o formulário
    form.reset();
  });
});

function addEncomendaTabela(novaEncomenda) {
  var tabela = document.querySelector("#tabela-clientes tbody");
  tabela.appendChild(montaTR(novaEncomenda));
}

function obtemEncomenda(formulario) {
  var encomenda = {
    nome: formulario.nome.value,
    produto: formulario.produto.value,
    qtde: formulario.qtde.value,
    unitario: formulario.unitario.value,
  };
  return encomenda;
}

function montaTR(dadosNovaEncomenda) {
  var linha = document.createElement("tr");
  linha.classList.add("cliente");

  linha.appendChild(montaTD(dadosNovaEncomenda.nome, "nome"));
  linha.appendChild(montaTD(dadosNovaEncomenda.produto, "produto"));
  linha.appendChild(montaTD(dadosNovaEncomenda.qtde, "qtde"));
  linha.appendChild(
    montaTD(
      formataValor(parseFloat(dadosNovaEncomenda.unitario)),
      "unitario"
    )
  );
  linha.appendChild(
    montaTD(
      calculaTotal(dadosNovaEncomenda.qtde, dadosNovaEncomenda.unitario),
      "total"
    )
  );

  // Adiciona botão de excluir
  var tdAcao = document.createElement("td");
  var btnExcluir = document.createElement("button");
  btnExcluir.textContent = "Excluir";
  btnExcluir.classList.add("btn-excluir");
  tdAcao.appendChild(btnExcluir);
  linha.appendChild(tdAcao);

  return linha;
}

function montaTD(dadoColuna, classe) {
  var coluna = document.createElement("td");
  coluna.textContent = dadoColuna;
  if (classe) {
    coluna.classList.add(classe);
  }
  return coluna;
}

function calculaTotal(qtde, unit) {
  var total = 0;
  total = qtde * unit;
  return formataValor(total);
}

function formataValor(valor) {
  var valor_formatado = valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
  return valor_formatado;
}
