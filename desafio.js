function exibirmensagem1(){
    document.getElementById("texto").innerText = "Seja bem-vindo!";
}
function mudarCor(){
        document.body.style.backgroundColor="rgb(61, 133, 201)";
    }
function corinicial (){
        document.getElementById("caixa").style.backgroundColor="red";
    }
function corfinal (){
        document.getElementById("caixa").style.backgroundColor="white";
    }
function limpaTexto(){
    document.getElementById("campoTexto")
    .value = "";
}
function mostrarTexto2(){
    let nome = document.getElementById("nome").value;
    document.getElementById("mensagem").innerText = "Nome digitado: " + nome;

}
function alterarCor(){
    document.body.style.backgroundColor="red";
    document.getElementById("nome").innerText
}
function mostrarTecla(){
    document.getElementById("msg1")
    .innerText = "Tecla pressionada!";
}
function boasvindas(){
    document.getElementById("boas").innerText = "Seja bem-vindo ao nosso site!"
} 
function mostrarmsg(){
        document.getElementById("msg2")
        .innerText = "Tamanho da tela alterado!"
    }