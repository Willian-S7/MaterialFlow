const botaoRequerimento = document.getElementById("botao-req");
const totalNum = document.getElementById("total-num");
const solicitadaNum = document.getElementById("solicitada-num");
const atendidaNum = document.getElementById("atendida-num");
const tabela = document.querySelector("tbody");

const requisicoes = [
    { material: "Tela", valor: 180.00, status: "Solicitada" },
    { material: "Teclado mecânico", valor: 150.00, status: "Solicitada" },
    { material: "Mouse", valor: 160.00, status: "Atendida" }
];


requisicoes.forEach(requisicao => {

    const linha = document.createElement("tr");

    const material = document.createElement("td");
    const valor = document.createElement("td");
    const statusItem = document.createElement("td");

    material.textContent = requisicao.material;
    valor.textContent = requisicao.valor;
    statusItem.textContent = requisicao.status;

    linha.appendChild(material);
    linha.appendChild(valor);
    linha.appendChild(statusItem);
    statusItem.classList.add("status");

    tabela.appendChild(linha);
});

totalNum.textContent = requisicoes.length;

solicitadaNum.textContent = requisicoes.filter(requisicao => requisicao.status === "Solicitada").length;

atendidaNum.textContent = requisicoes.filter(requisicao => requisicao.status === "Atendida").length;