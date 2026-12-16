const apiPrincipal = "https://dummyjson.com/";
const apiProdutos = "https://dummyjson.com/products?limit=100";
const apiCategorias = "https://dummyjson.com/products/categories";
async function consultarAPI() {

try {

const respostaProdutos = await fetch(apiProdutos);
const dadosProdutos = await respostaProdutos.json();
const respostaCategorias = await fetch(apiCategorias);
const dadosCategorias = await respostaCategorias.json();
console.log("DummyJSON conectada com sucesso!");
console.log("Produtos recebidos:", dadosProdutos.products.length);
console.log("Categorias recebidas:", dadosCategorias.length);

} catch (erro) {
console.error("Erro ao conectar com a DummyJSON:", erro);
}
}
async function carregarProdutos() {

const paginas = [
"camiseta.html",
"tenis.html",
"calca.html"
];

 let todosProdutos = [];
for (let pagina of paginas) {
const resposta = await fetch(pagina);
const html = await resposta.text();
 const documento = new DOMParser().parseFromString(
     html,
    "text/html"
);

 const produtos = documento.querySelectorAll(".produto");
 produtos.forEach(produto => {

 const nome = produto.querySelector("h3").textContent;
 const preco = produto.querySelector("p").textContent;
 const imagem = produto.querySelector("img").getAttribute("src");

 todosProdutos.push({
    nome: nome,
    preco: preco,
    imagem: imagem
        });

});
}

return todosProdutos;
}

const formulario = document.getElementById("formPesquisa");
const campoPesquisa = document.getElementById("pesquisa");


formulario.addEventListener("submit", async function(event) {
event.preventDefault();
const pesquisa = campoPesquisa.value
 .trim()
 .toLowerCase()
 .normalize("NFD")
 .replace(/[\u0300-\u036f]/g, "");

    if (pesquisa === "") {
       return;
    }

try {
 const todosProdutos = await carregarProdutos();
const encontrados = todosProdutos.filter(produto => {
 const nome = produto.nome
.toLowerCase()
 .normalize("NFD")
 .replace(/[\u0300-\u036f]/g, "");
 return nome.includes(pesquisa);

 });

 mostrarResultados(encontrados);

} catch (erro) {

 console.error("Erro ao pesquisar produtos:", erro);

 }

});



function mostrarResultados(produtos) {
const resultados = document.getElementById("resultados");
const lista = document.getElementById("listaResultados");
const titulo = resultados.querySelector("h2");
resultados.style.display = "block";
document.querySelector(".categorias > h2").style.display = "none";
document.querySelector(".categorias-grid").style.display = "none";
titulo.textContent = produtos.length + " produtos encontrados";
lista.innerHTML = "";
produtos.forEach(produto => {
 lista.innerHTML += `
 <div class="produto">
 <img src="${produto.imagem}" alt="${produto.nome}">
 <div class="produto-info">
  <h3>${produto.nome}</h3>
   <p>${produto.preco}</p>
  </div>
    </div>
   `;

});

if (produtos.length === 0) {

 lista.innerHTML = "<p>Nenhum produto encontrado.</p>";

 }

}
