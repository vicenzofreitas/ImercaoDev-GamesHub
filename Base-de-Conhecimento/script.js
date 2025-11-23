let dados = [];
let cardContainer = document.querySelector("#cardContainer");

// Carrega os dados assim que a página abre
window.onload = async () => {
    await carregarDados();
    renderizarCards(dados); // Mostra todos os jogos inicialmente
};

async function carregarDados() {
    let resposta = await fetch("data.json");
    dados = await resposta.json();
}

function iniciarBusca() {
    const termoBusca = document.querySelector("#inputBusca").value.toLowerCase().trim();
    
    // Limpa o container
    cardContainer.innerHTML = "";
    
    if (termoBusca === "") {
        // Se o campo estiver vazio, mostra todos os jogos
        renderizarCards(dados);
        return;
    }
    
    // Filtra os jogos que contêm o termo de busca
    const jogosFiltrados = dados.filter(jogo => 
        jogo.nome.toLowerCase().includes(termoBusca)
    );
    
    // Renderiza apenas os jogos filtrados
    renderizarCards(jogosFiltrados);
}

function renderizarCards(dadosParaRenderizar) {
    // Limpa o container antes de adicionar novos cards
    cardContainer.innerHTML = "";
    
    for (let dado of dadosParaRenderizar) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
            <img src="${dado.imagem}" alt="${dado.nome}"/>
            <div class="content">
                <h2>${dado.nome}</h2>
                <p>${dado.descrição}</p>
                <p><strong>Ano: ${dado.ano}</strong></p>
                <a href="gamepage.html?id=${encodeURIComponent(dado.nome)}" class="ver-mais-btn">Ver mais</a>
            </div>
        `;
        cardContainer.appendChild(article);
    }
    
    // Se nenhum jogo for encontrado
    if (dadosParaRenderizar.length === 0) {
        cardContainer.innerHTML = "<p>Nenhum jogo encontrado. Tente outro termo de busca.</p>";
    }
}

// Adiciona evento para buscar ao pressionar Enter
document.querySelector("#inputBusca").addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        iniciarBusca();
    }
});
