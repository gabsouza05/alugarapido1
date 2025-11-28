const selectCategoria = document.querySelector("#categoria");
const inputValor = document.querySelector("#valor");
const btnFiltrar = document.querySelector("#filtrar");
const busca = document.querySelector("#busca");

const btnMenu = document.querySelector("#btn-menu");
const menuLateral = document.querySelector("#menu-lateral");

btnMenu.addEventListener("click", () => {
    if (menuLateral.style.left === "" || menuLateral.style.left === "-200px") {
        menuLateral.style.left = "0";
    } else {
        menuLateral.style.left = "-200px";
    }
});

const produtos = [
    { imagem: "manhart-vw-golf-gti-290.jpg", nome: "Golf GTI", valor: 280.00, categoria: 4 },
    { imagem: "nivus.webp", nome: "Nivus Highline", valor: 200.00, categoria: 1 },
    { imagem: "supra.webp", nome: "Supra mk4", valor: 3500.00, categoria: 3 }
];

const card = document.querySelector(".box");
const main = document.querySelector("main");

card.style.display = "none";

let valorMax = 0;

produtos.forEach((produto) => {
    let NovoCard = card.cloneNode(true);
    NovoCard.style.display = "block";

    NovoCard.querySelector("img").src = produto.imagem;
    NovoCard.querySelector(".nome").innerHTML = produto.nome;
   NovoCard.querySelector(".valor").innerHTML = "R$ " + produto.valor.toFixed(2);
    NovoCard.querySelector(".categoria").innerHTML = produto.categoria;

    main.appendChild(NovoCard);

    if (produto.valor > valorMax) {
        valorMax = Math.round(produto.valor);
    }
});

inputValor.max = valorMax;

busca.addEventListener("keyup", () => {
    const texto = busca.value.toLowerCase();

    document.querySelectorAll(".box").forEach(box => {
        const nome = box.querySelector(".nome").innerHTML.toLowerCase();

        if (nome.includes(texto)) {
            box.style.display = "block";
        } else {
            box.style.display = "none";
        }
    });
});

btnFiltrar.addEventListener("click", (event) => {
    event.preventDefault();

    const catSel = selectCategoria.value;
    const valSel = Number(inputValor.value);

    document.querySelectorAll(".box").forEach(box => {
        const catBox = box.querySelector(".categoria").innerHTML;

        const valBox = Number(
            box.querySelector(".valor").innerHTML
                .replace("R$", "")
                .replace(",", ".")
                .trim()
        );

        if (
            (catSel == 0 || catBox == catSel) &&
            (valSel == 0 || valBox <= valSel)
        ) {
            box.style.display = "block";
        } else {
            box.style.display = "none";
        }
    });
});

inputValor.addEventListener("input", () => {
    document.querySelector("#spVal").innerHTML = "R$ " + inputValor.value;
});
