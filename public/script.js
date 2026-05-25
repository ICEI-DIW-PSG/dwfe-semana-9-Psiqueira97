// arrumando a base de dados em json q o prof pediu
// tem q ter 8 produtos no minimo, vamo colocar uns trem de informatica
const data = {
    produtos: [
        {
            id: 1,
            nome: "iPhone 13",
            preco: 3500.00,
            categoria: "Celulares",
            imagem: "https://via.placeholder.com/150", // dps vejo se arrumo link de img q funciona, vai esse padrao por enquanto
            descricao: "Celular da maçã, muito caro slc.",
            emEstoque: true
        },
        {
            id: 2,
            nome: "Notebook Positivo",
            preco: 1200.90,
            categoria: "Notebooks",
            imagem: "https://via.placeholder.com/150",
            descricao: "Notebook pra sofrer no VS Code durante a aula.",
            emEstoque: true
        },
        {
            id: 3,
            nome: "Mouse Gamer RGB",
            preco: 150.50,
            categoria: "Acessórios",
            imagem: "https://via.placeholder.com/150",
            descricao: "Pisca mais que árvore de natal, dá mais FPS confia.",
            emEstoque: true 
        },
        {
            id: 4,
            nome: "Teclado Mecânico",
            preco: 250.00,
            categoria: "Acessórios",
            imagem: "https://via.placeholder.com/150",
            descricao: "Barulhento pra irritar a mãe de madrugada jogando.",
            emEstoque: false // botei false pra testar se o layout não quebra dps
        },
        {
            id: 5,
            nome: "Monitor 144Hz",
            preco: 850.00,
            categoria: "Acessórios",
            imagem: "https://via.placeholder.com/150",
            descricao: "Pra ver o boneco morrendo mais fluido no jogo.",
            emEstoque: true
        },
        {
            id: 6,
            nome: "Headset Multilaser",
            preco: 50.00,
            categoria: "Acessórios",
            imagem: "https://via.placeholder.com/150",
            descricao: "Quebra em dois meses mas o mic funciona de boa.",
            emEstoque: true
        },
        {
            id: 7,
            nome: "Elden Ring",
            preco: 250.00,
            categoria: "Games",
            imagem: "https://via.placeholder.com/150",
            descricao: "Jogo pra passar raiva e quebrar o teclado novo.",
            emEstoque: true
        },
        {
            id: 8,
            nome: "Cabo HDMI 2 Metros",
            preco: 15.90,
            categoria: "Acessórios",
            imagem: "https://via.placeholder.com/150",
            descricao: "Sempre some quando a gente mais precisa dessa parada.",
            emEstoque: false
        }
    ]
};

// pegando as divs do html usando os metodos chatos do dom (item B.2)
const productList = document.getElementById("product-list");
const productDetails = document.getElementById("product-details");
const searchInput = document.querySelector("#search");
const categorySelect = document.querySelector("#category");
const btnRender = document.querySelector("#btnRender"); 

// funcao pra formatar o dinheirinho pra ficar brabo (item B.3)
function formatPrice(preco) {
    // toFixed pra ficar com 2 casas e replace pra trocar o ponto por virgula padrao br
    return "R$ " + preco.toFixed(2).replace('.', ',');
}

// preenchendo as categorias no select pra nao ter q digitar uma por uma no html kkk
function renderCategories() {
    // map pra pegar so as categorias e set pra tirar os repetidos (vi isso num tutorial)
    const categoriasUnicas = [...new Set(data.produtos.map(p => p.categoria))];
    
    categoriasUnicas.forEach(cat => {
        const option = document.createElement("option");
        option.value = cat;
        option.textContent = cat;
        categorySelect.appendChild(option); // jogando pro select la no html
    });
}

// cria o visual de cada produtinho na raca
function createProductCard(produto) {
    const card = document.createElement("div");
    card.setAttribute("data-id", produto.id);
    card.classList.add("card");
    
    // mandou usar pelo menos 1 style via js, entao toma varios pra garantir
    card.style.border = "1px solid black";
    card.style.padding = "10px";
    card.style.margin = "10px";
    card.style.borderRadius = "5px";
    card.style.width = "220px";
    card.style.display = "inline-block"; // pro bagulho nao ficar um embaixo do outro feiao
    card.style.verticalAlign = "top";

    // botando as info na tela com innerHTML igual o enunciado pede
    card.innerHTML = `
        <h3>${produto.nome}</h3>
        <img src="${produto.imagem}" alt="${produto.nome}" style="width: 100%;">
        <p><strong>${formatPrice(produto.preco)}</strong></p>
        <p><small>Cat: ${produto.categoria}</small></p>
    `;

    // criando botao de detalhes separado pra conseguir colocar o evento de clique
    const btnDetalhes = document.createElement("button");
    btnDetalhes.textContent = "Ver detalhes";
    btnDetalhes.addEventListener("click", function() {
        showProductDetails(produto); // chama a funcao q mostra as fofocas embaixo
    });

    // botao pra destacar (borda forte ou cor)
    const btnDestacar = document.createElement("button");
    btnDestacar.textContent = "Destacar";
    btnDestacar.addEventListener("click", function() {
        // classList.toggle pq é mais facil q fazer if/else gigante
        card.classList.toggle("highlight");
        
        // se a gente nao fizer o css, garante o destaque no inline style msm
        if(card.style.backgroundColor === "yellow") {
            card.style.backgroundColor = "transparent";
            card.style.borderWidth = "1px";
        } else {
            card.style.backgroundColor = "yellow";
            card.style.borderWidth = "3px"; // fica com borda grossa pra destacar
        }
    });

    // joga os botoes dentro do card senao eles nao aparecem
    card.appendChild(btnDetalhes);
    card.appendChild(btnDestacar);

    return card; // retorna o bagulho pronto
}

// funcao q mostra as infos do produto na div de detalhes
function showProductDetails(produto) {
    // metendo um ternario pra facilitar a vida no estoque
    const statusEstoque = produto.emEstoque ? "Tem no estoque po" : "Acabou, chora";
    
    // usando innerHTML direto pra ser mais rapido
    productDetails.innerHTML = `
        <hr>
        <h2>Detalhes da Parada</h2>
        <p><strong>Nome:</strong> ${produto.nome}</p>
        <p><strong>Preço:</strong> ${formatPrice(produto.preco)}</p>
        <p><strong>Categoria:</strong> ${produto.categoria}</p>
        <p><strong>Estoque:</strong> ${statusEstoque}</p>
        <p><strong>Descrição:</strong> ${produto.descricao}</p>
    `;
}

// limpa a tela e joga os cards tudo de novo
function renderProducts(produtos) {
    productList.innerHTML = ""; // limpando antes de tacar mais coisa pra n duplicar
    
    produtos.forEach(produto => {
        const cardPronto = createProductCard(produto);
        productList.appendChild(cardPronto); // appendChild q o prof obrigou
    });

    // B.5 - prof pediu pra usar querySelectorAll DEPOIS q os cards renderizarem
    const todosOsCards = document.querySelectorAll(".card");
    console.log(`Renderizou ${todosOsCards.length} cards na tela...`);
    
    // metendo um loop pra mostrar o data-id de cada um no console igual o exercicio pede
    todosOsCards.forEach(card => {
        console.log("ID q ta no card: " + card.getAttribute("data-id"));
    });
}

// B.3 funcao q filtra os produto baseado no q o usuario digitou/selecionou
function filterProducts() {
    // pegando os valor q o usuario quer
    const textoBusca = searchInput.value.toLowerCase();
    const categoriaSelecionada = categorySelect.value;

    // logica de filtro meio cabulosa mas q funciona
    const produtosFiltrados = data.produtos.filter(produto => {
        const bateTexto = produto.nome.toLowerCase().includes(textoBusca);
        const bateCategoria = categoriaSelecionada === "Todas" || produto.categoria === categoriaSelecionada;
        
        return bateTexto && bateCategoria; // tem q bater os dois requisitos
    });

    renderProducts(produtosFiltrados); // joga a lista nova filtrada pra renderizar
}


// AREA DOS EVENTOS (B.4 do enunciado)


// fica ouvindo qnd o cara digita e ja filtra sozinho
searchInput.addEventListener("input", filterProducts);

// ouve se mudar o combo box da categoria
categorySelect.addEventListener("change", filterProducts);

// botao renderizar q ele pediu (vai resetar com os dado td)
btnRender.addEventListener("click", function() {
    renderProducts(data.produtos);
});


// RODANDO A PARADA QUANDO A PAGINA CARREGA

renderCategories(); // preenche o combobox
renderProducts(data.produtos); // joga os 8 produtos na tela inicial