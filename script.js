let chave = "9074ff8d228f40f1ee90d89be2bf4146"; //Chave de API

function colocarNaTela(dados) {  // Função para exibir os dados meteorológicos na tela
    document.querySelector(".cidade").innerHTML = "Tempo em " + dados.name;// Exibe o nome da cidade
    document.querySelector(".temp").innerHTML = Math.floor(dados.main.temp) + "°C"; // Exibe a temperatura arredondada
    //exibe o ícone do clima
    document.querySelector(".icone").src = "https://openweathermap.org/img/wn/" + dados.weather[0].icon + ".png";
}

async function buscarCidade(cidade) { // Funcçao assincona para buscar os dados metereologicos 
    let dados = await fetch("https://api.openweathermap.org/data/2.5/weather?q="+
        cidade+
        "&appid="+
        chave+
        "&lang=pt_br"+
        "&units=metric") // Faz a requisição à API

    .then(resposta => resposta.json()); //converte a resposta para JSON
    colocarNaTela(dados); // Chama a função para exibir os dados na tela
}

function cliqueNoBotao() { // Função chamada quando o botão é clicado
    let cidade = document.querySelector(".input-cidade").value; // Obtém o nome da cidade do input
    buscarCidade(cidade); // Chama a função para buscar os dados metereológicos
}



const input = document.querySelector(".input-cidade");


input.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        cliqueNoBotao(); // Chama sua função de busca
    }
});