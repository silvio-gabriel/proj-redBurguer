let carrinho = []

let produtoAtual = null


const botoes = document.querySelectorAll(".btn-add")

botoes.forEach(botao => {

    botao.addEventListener("click", () => {

        produtoAtual = {

            nome: botao.dataset.nome,

            preco: Number(botao.dataset.preco)

        }

        const modal = new bootstrap.Modal(
            document.getElementById("modalIngredientes")
        )

        modal.show()

    })

})


document
    .getElementById("confirmarItem")
    .addEventListener("click", () => {

        const checks =
            document.querySelectorAll(
                "#modalIngredientes input:checked"
            )

        const ingredientes = []

        checks.forEach(c => {

            ingredientes.push(c.value)

        })

        const item = {

            nome: produtoAtual.nome,

            preco: produtoAtual.preco,

            ingredientes: ingredientes

        }

        carrinho.push(item)

        atualizarCarrinho()

        const modal = bootstrap.Modal.getInstance(
            document.getElementById("modalIngredientes")
        )

        modal.hide()

    })


function atualizarCarrinho() {

    const lista =
        document.getElementById("lista-carrinho")

    const totalElemento =
        document.getElementById("total")

    lista.innerHTML = ""

    let total = 0


    carrinho.forEach(item => {

        const li =
            document.createElement("li")

        li.textContent =
            `${item.nome} (${item.ingredientes.join(", ")}) - R$ ${item.preco}`

        lista.appendChild(li)

        total += item.preco

    })

    totalElemento.textContent =
        total.toFixed(2)

}



document
    .getElementById("finalizar")
    .addEventListener("click", () => {

        const codigo =
            Math.floor(Math.random() * 10000)

        alert(
            `Pedido confirmado! Seu número é ${codigo}`
        )

        carrinho = []

        atualizarCarrinho()

    })