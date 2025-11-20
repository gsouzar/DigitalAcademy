// js/processa_pedido.js

document.addEventListener('DOMContentLoaded', function() {
    // 1. Verificar se há dados de pedido armazenados
    const pedidoJSON = localStorage.getItem('novoPedido');

    if (pedidoJSON) {
        const novoPedido = JSON.parse(pedidoJSON);

        // A função 'addEncomendaTabela' está definida em 'adiciona_encomenda.js'
        // e será usada para adicionar o novo pedido à tabela.
        if (typeof addEncomendaTabela === 'function') {
            
            // 2. Adicionar à tabela
            addEncomendaTabela(novoPedido);
            
            // 3. Limpar o localStorage para não adicionar o mesmo pedido novamente
            localStorage.removeItem('novoPedido');

            console.log(`Pedido de "${novoPedido.produto}" de ${novoPedido.nome} adicionado à tabela.`);
            
        } else {
            console.error("A função 'addEncomendaTabela' não foi encontrada. Verifique a inclusão de 'adiciona_encomenda.js'.");
        }
    }
});