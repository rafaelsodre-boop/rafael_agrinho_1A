function mostrarMensagem() {
    document.getElementById("mensagem").innerHTML =
    "🌱 O futuro sustentável depende de ações conscientes no campo!";
}

function contador() {

    let valor = 0;

    let intervalo = setInterval(() => {

        valor += 10;

        document.getElementById("numero").innerHTML = valor;

        if(valor >= 1000){
            clearInterval(intervalo);
        }

    }, 20);
}