let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = []; 
let numeroMaximo = 10;

console.log(numeroSecreto);

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector (elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById("valorUsuario").value); 
 
    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento("p",`¡Felicidades! Acertaste el número en ${intentos} ${(intentos == 1) ? "vez" : "veces"}`);
        document.getElementById("reiniciar").removeAttribute("disabled");
    } else  {

        if (numeroDeUsuario > numeroSecreto) {
            asignarTextoElemento("p","el número secreto es menor");
        } else {
            asignarTextoElemento("p","el número secreto es mayor"); 
        }
        intentos ++;     
        limpiarCaja();
    }
    return;
} 

function limpiarCaja() {
    let valorCaja = document.querySelector("#valorUsuario").value = "";
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo) +1;   
    //si el numero generado está incluida en la lista
    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    //si ya sorteamos todos los números 
    if (listaNumerosSorteados.length == numeroMaximo) {
        asignarTextoElemento("p","Ya se sortearon todos los números posibles");
    } else {
             //si numero generado esta incluido en la lista 
        if (listaNumerosSorteados.includes(numeroGenerado)){
            return generarNumeroSecreto();
        } else {
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

function condicionesIniciales() {
    asignarTextoElemento("h1","Juguemos a el número secreto");
    asignarTextoElemento("p",`Indica un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1; 
}


function reiniciarJuego(){     
//limpiar caja
limpiarCaja();
//indiicar intervalos de número
//generar el número aleatorio
//inicializar el número de intentos
condicionesIniciales();
//deshabilitar el boton de nueno juegos
document.querySelector("#reiniciar").setAttribute("disabled","true");

}

condicionesIniciales(); 


