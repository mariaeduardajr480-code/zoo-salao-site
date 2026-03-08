document.getElementById("formContato").addEventListener("submit", function(e){
    e.preventDefault();
    alert("Mensagem enviada com sucesso! Em breve entraremos em contato.");
});
document.getElementById("formOrcamento").addEventListener("submit", function(e) {

e.preventDefault();

let nome = document.getElementById("nome").value;
let email = document.getElementById("email").value;
let whatsapp = document.getElementById("whatsapp").value;
let data = document.getElementById("data").value;
let evento = document.getElementById("evento").value;
let convidados = document.getElementById("convidados").value;

let mensagem = `Olá, gostaria de fazer um orçamento para o Zoo Salão de Festa.

Nome: ${nome}
Email: ${email}
Whatsapp: ${whatsapp}
Data do evento: ${data}
Tipo de evento: ${evento}
Convidados: ${convidados}`;

let numero = "5521992913934";

let url = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;

window.open(url, "_blank");

});