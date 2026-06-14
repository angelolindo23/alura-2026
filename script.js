function mostrarMensagem() {

alert(
"🌱 O futuro depende de uma agricultura forte, tecnológica e sustentável!"
);

}

function iniciarContagem() {

let numero = document.getElementById("contador");

let valor = 0;

let intervalo = setInterval(() => {

valor += 20;

numero.textContent = valor;

if(valor >= 2000){

clearInterval(intervalo);

}

},15);

}