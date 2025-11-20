document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('modal-compra');
    const btnOpen = document.querySelectorAll('.open-modal');
    const btnClose = document.querySelector('.close-btn');
    
    // Adicionado: Seleciona o botão de finalizar compra
    const btnFinalizar = document.querySelector('.btn-finalizar');

    // Função para fechar o modal
    function closeModal() {
        modal.classList.remove('active');
    }

    // Ação de fechar ao clicar no X
    btnClose.onclick = closeModal;

    // NOVO: Ação para capturar os dados, salvar e redirecionar
    btnFinalizar.addEventListener('click', function(event) {
        event.preventDefault(); 
        
        // 1. Coletar dados (Nome e E-mail)
        const nomeInput = document.getElementById('modal-nome').value.trim(); // NOVO: Captura o nome
        const emailInput = document.getElementById('modal-email').value.trim();
        const cursoNome = document.getElementById('curso-nome').innerText;
        const cursoPrecoTexto = document.getElementById('curso-preco').innerText;

        // Limpar e validar dados essenciais
        if (!nomeInput) { // Valida o nome
            alert('Por favor, insira seu nome para finalizar a compra.');
            return;
        }
        if (!emailInput) {
            alert('Por favor, insira seu e-mail para finalizar a compra.');
            return;
        }

        // Limpa o valor do preço para ficar compatível com suas funções de cálculo (R$ 97,00 -> 97.00)
        const precoLimpo = cursoPrecoTexto.replace('R$', '').replace(',', '.').trim();
        const precoFloat = parseFloat(precoLimpo);

        if (precoFloat <= 0 || isNaN(precoFloat)) {
             alert('Erro no preço do produto. A compra não pode ser finalizada.');
             return;
        }
        
        // 2. Montar objeto do pedido: AGORA USA O 'nomeInput' para o campo 'nome'
        const novoPedido = {
            nome: nomeInput, // <--- AQUI USAMOS O NOME DO CLIENTE
            produto: cursoNome,
            qtde: '1', 
            unitario: precoFloat.toFixed(2) 
        };

        // 3. Armazenar no Local Storage antes de redirecionar
        localStorage.setItem('novoPedido', JSON.stringify(novoPedido));

        // 4. Redirecionar para a página de encomendas
        window.location.href = 'encomendas.html';
    });

    // Ação de fechar ao clicar fora do modal
    window.onclick = function(event) {
        if (event.target == modal) {
            closeModal();
        }
    }

    // Ação para abrir o modal e preencher o conteúdo
    btnOpen.forEach(button => {
        button.addEventListener('click', function() {
            // Pega o elemento 'card' pai
            const card = button.closest('.card');
            const imgElement = card.querySelector('img');

            // Coleta os dados usando atributos data- no <img> (fonte do pop-up)
            const title = imgElement.getAttribute('data-title') || card.querySelector('h3').innerText;
            const description = imgElement.getAttribute('data-description') || card.querySelector('p').innerText;
            const price = imgElement.getAttribute('data-price') || card.querySelector('.price').innerText;
            const imgSrc = imgElement.getAttribute('src');

            // Preenche o conteúdo do modal
            document.getElementById('curso-nome').innerText = title;
            document.getElementById('curso-desc').innerText = description;
            document.getElementById('curso-preco').innerText = price;
            document.getElementById('modal-img').src = imgSrc;
            
            // Abre o modal
            modal.classList.add('active');
        });
    });
});