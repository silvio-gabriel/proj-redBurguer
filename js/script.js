
const produtos = [
    {
        id: 1,
        nome: "Duplo Cheddar",
        preco: 19.90,
        ingredientes: [
            { nome: "Queijo", preco: 2 },
            { nome: "Bacon", preco: 3 },
            { nome: "Ovo", preco: 2 }
        ]
    }
];



let produtoAtual = null;



function abrirModal(botao) {

    const id = botao.dataset.id;

    produtoAtual = produtos.find(p => p.id == id);

    document.getElementById("tituloProduto").innerText = produtoAtual.nome;

    let html = "";

    produtoAtual.ingredientes.forEach((ing, i) => {
        html += `
      <label>
        <input type="checkbox" value="${i}">
        ${ing.nome} (+R$ ${ing.preco})
      </label><br>
    `;
    });

    document.getElementById("listaIngredientes").innerHTML = html;

    document.getElementById("modalIngredientes").style.display = "flex";
}


function fecharModal() {
    document.getElementById("modalIngredientes").style.display = "none";
}

function confirmarPedido() {

    const checkboxes = document.querySelectorAll("#listaIngredientes input");

    let ingredientesSelecionados = [];
    let total = produtoAtual.preco;

    checkboxes.forEach(cb => {
        if (cb.checked) {
            const ing = produtoAtual.ingredientes[cb.value];
            ingredientesSelecionados.push(ing.nome);
            total += ing.preco;
        }
    });

    const pedido = {
        nome: produtoAtual.nome,
        ingredientes: ingredientesSelecionados,
        total: total
    };

    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

    carrinho.push(pedido);

    localStorage.setItem("carrinho", JSON.stringify(carrinho));

    alert("✅ Adicionado ao carrinho!");

    fecharModal();

    atualizarContadorCarrinho();
}

function carregarCarrinho() {

    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

    const lista = document.getElementById("listaCarrinho");
    const totalElemento = document.getElementById("total");

    if (!lista) return;

    lista.innerHTML = "";

    let totalFinal = 0;

    carrinho.forEach((item, index) => {

        const li = document.createElement("li");

        li.innerHTML = `
      <strong>${item.nome}</strong><br>
      ${item.ingredientes.join(", ") || "Sem adicionais"}<br>
      R$ ${item.total.toFixed(2)}
      <br>
      <button onclick="removerItem(${index})">❌ Remover</button>
    `;

        lista.appendChild(li);

        totalFinal += item.total;
    });

    totalElemento.innerText = "Total: R$ " + totalFinal.toFixed(2);
}

function removerItem(index) {

    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

    carrinho.splice(index, 1);

    localStorage.setItem("carrinho", JSON.stringify(carrinho));

    carregarCarrinho();
    atualizarContadorCarrinho();
}

function atualizarContadorCarrinho() {

    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

    const contador = document.getElementById("contadorCarrinho");

    if (contador) {
        contador.innerText = carrinho.length;
    }
}

carregarCarrinho();
atualizarContadorCarrinho();



function finalizaPedido(){

}