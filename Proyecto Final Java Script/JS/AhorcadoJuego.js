/**
* 
*      SANTIAGO ENRIQUE DE ROSA VASQUEZ - 2023220
* 
* Instrucciones:
* - Se desarrollará un programa que resuelva el juego de Ahorcado.
* - Deberá utilizar un vector de 20 palabras.
* - Cada palabra se genera aleatoriamente.
* - Debe mostrarse en el navegador las líneas por cada una de las letras.
* - Los botones deben generarse en tiempo de ejecución con cada letra.
* - Se deben contabilizar los intentos.
* - Son máximo de 7 intentos y cada intento dibuja:
*   1. Cabeza
*   2. Torso
*   3. Un pie
*   4. Otro pie
*   5. Un brazo
*   6. Otro brazo
*   7. Ahorcado completo
* - Al finalizar los 7 intentos, si no descubrió la palabra debe mostrarla.
* - Debe controlar qué letras ya se usaron y no permitir repetirlas.
* - Si gana antes de los 7 intentos, mostrar mensaje que adivinó la palabra
*   y la cantidad de intentos usados.
*/


const figuraEl = document.getElementById("figura-ahorcado");
const palabraSecretaEl = document.getElementById("palabra-secreta");
const tecladoEl = document.getElementById("teclado");
const mensajeEl = document.getElementById("mensaje");
const intentosRestantesEl = document.getElementById("intentos-restantes");


//LISTA DE PALABRAS
const palabrasSecreta = [
    "variable","programacion","herencia","polimorfismo",
    "herencia","encapsulamiento","abstraccion","kahoot",
    "springboot","maven","woorkbench","psint",
    "entidades","codigo","trycatch","matrices",
    "vectores","javascript","function","let"
];
//FUNCIONAMIENTO DE IMPRECIÓN Y ELECCIONDE PALABRA
function AhorcadoJuego() {
    const cuerpoMuñeco = [
            `            +---+
            |   |
                |
                |
                |
                |
            ¬¬¬¬¬¬¬¬¬`,
            `            +---+
            |   |
            O   |
                |
                |
                |
            ¬¬¬¬¬¬¬¬¬`,
            `            +---+
            |   |
            O   |
            |   |
                |
                |
            ¬¬¬¬¬¬¬¬¬`,
            `            +---+
            |   |
            O   |
            |   |
           |    |
                |
            ¬¬¬¬¬¬¬¬¬`,
            `            +---+
            |   |
            O   |
            |   |
           | |  |
                |
            ¬¬¬¬¬¬¬¬¬`,
            `            +---+
            |   |
            O   |
           -|   |
           | |  |
                |
            ¬¬¬¬¬¬¬¬¬`,
            `            +---+
            |   |
            O   |
           -|-  |
           | |  |
                |
            ¬¬¬¬¬¬¬¬¬`,
            `            +---+
            |   |
            X   |
           -|-  |
           | |  |
                |
            ¬¬¬¬¬¬¬¬¬`,
    ];

    let posicionPalabra = Math.trunc(Math.random() * 20 + 0);
    let palabra = palabrasSecreta[posicionPalabra];
    let palabraAdivinar = [];
    for (let i = 0; i < palabra.length; i++) {
        palabraAdivinar[i] = "_";
    }

    //FUNCIONAMIENTO DE VIDAS O INTENTOS
    //FUNCIONAMIENTO DE INGRESO Y DETECCION DE LETRAS (USADA,CORRECTA,COMPLETADA)
    let intentosUsados = 0;
    const intentosIniciales = 7;
    let letrasUsadas = [];
    let juegoTerminado = false; 

    function actualizarPantalla() {
        figuraEl.textContent = cuerpoMuñeco[intentosUsados];
        let palabraMostrada = ""; 

        for (let i = 0; i < palabraAdivinar.length; i++) {
            palabraMostrada += palabraAdivinar[i] + " ";
        }
        
        palabraSecretaEl.textContent = palabraMostrada;
        if (!juegoTerminado) {
             intentosRestantesEl.textContent = `Intentos restantes: ${intentosIniciales - intentosUsados}`;
        }
    }

    function ingresoLetra(letra) {
        if (juegoTerminado) {
            return;
        }

        let usada = false;
        for (let i = 0; i < letrasUsadas.length; i++) {
            if (letrasUsadas[i] == letra) {
                usada = true;
                break;
            }
        }
        
        document.getElementById(`btn-${letra}`).disabled = true;

        if (usada) {
            mensajeEl.textContent = "Esa letra ya se uso";
        } else {
            letrasUsadas[letrasUsadas.length] = letra;

            let correcta = false;
            for (let j = 0; j < palabra.length; j++) {
                if (palabra[j] == letra) {
                    palabraAdivinar[j] = letra;
                    correcta = true;
                }
            }

            if (!correcta) {
                intentosUsados++;
                mensajeEl.textContent = "La letra no esta";
            } else {
                mensajeEl.textContent = "La letra si esta";
            }
        }
        
        actualizarPantalla(); 
        let palabraAdivinada = true;
        for (let k = 0; k < palabraAdivinar.length; k++) {
            if (palabraAdivinar[k] == "_") {
                palabraAdivinada = false;
                break;
            }
        }

        if (palabraAdivinada) {
            mensajeEl.textContent = `La Adivinaste, la palabra era "${palabra}"usaste ${intentosUsados} intentos`;
            juegoTerminado = true;
            intentosRestantesEl.textContent = ""; 
        }
        
        if (!palabraAdivinada && intentosUsados >= intentosIniciales) {
            mensajeEl.textContent = `No lo lograste, la palabra era "${palabra}"`;
            figuraEl.textContent = cuerpoMuñeco[cuerpoMuñeco.length-1]; 
            juegoTerminado = true;
            intentosRestantesEl.textContent = "";
        }
        
        if (juegoTerminado) {
            tecladoEl.querySelectorAll("button").forEach(btn => btn.disabled = true);
        }
    }
    
    tecladoEl.innerHTML = ""; 
    mensajeEl.textContent = ""; 
    intentosRestantesEl.textContent = "";
    const alfabeto = "abcdefghijklmnopqrstuvwxyz";
    for (const letra of alfabeto) {
        const boton = document.createElement("button");
        boton.textContent = letra;
        boton.id = `btn-${letra}`;
        boton.addEventListener("click", () => ingresoLetra(letra));
        tecladoEl.appendChild(boton);
    }
    actualizarPantalla();
}

AhorcadoJuego();