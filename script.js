function continuar(){

let nome = document.getElementById("nome").value
let telefone = document.getElementById("telefone").value

if(nome == "" || telefone == ""){

alert("Preencha nome e telefone")

return

}

document.getElementById("cadastro").style.display = "none"

document.getElementById("sistema").style.display = "block"

}

let angulo = 0

function girarRoleta(){

let wheel = document.getElementById("wheel")

let premios = [
"5% de desconto",
"10% de desconto",
"15% de desconto",
"Brinde especial",
"Tente novamente"
]

let numero = Math.floor(Math.random()*premios.length)

let giro = 360 * 5 + numero * 72

angulo += giro

wheel.style.transform = "rotate(" + angulo + "deg)"

setTimeout(function(){

document.getElementById("resultado").innerText =
"🎉 Você ganhou: " + premios[numero]

},3000)

}