let primerNumero='';
let segundoNumero='';
let operacion='';
let resultado=null;

const botonesNumeros = document.querySelectorAll('.numero');
const botonesSignos = document.querySelectorAll('.signo');
const botonIgual = document.querySelector('.igual');
const botonC = document.getElementById('botonLimpiar');
const visor = document.querySelector('.visor');
const botonRetroceso = document.getElementById('retroceso');

botonesNumeros.forEach(boton => {
    boton.addEventListener('click', () => {
        if (operacion === '') {
            primerNumero += boton.textContent;
            visor.textContent = primerNumero;
        } else {
            segundoNumero += boton.textContent;
            visor.textContent = segundoNumero;
        } 
        
    });
});

botonesSignos.forEach(boton => {
    boton.addEventListener('click', () => {
        if (primerNumero !== '') {
            operacion = boton.textContent;
            visor.textContent = primerNumero;
            
        }
    });
});

botonRetroceso.addEventListener('click', () => {
    if (operacion === '') {
        primerNumero = primerNumero.slice(0, -1);
        visor.textContent = primerNumero || '0';
    } else {
        segundoNumero = segundoNumero.slice(0, -1);
        visor.textContent = segundoNumero || '0';
    }
});

let ultimoSegundoNumero=null;

botonIgual.addEventListener('click', () => {

    
    if (primerNumero !== '' && segundoNumero !== '' && operacion !== '') {

        const num1 = parseFloat(primerNumero);
        const num2 = parseFloat(segundoNumero);

        ultimoSegundoNumero = num2;   
        resultado = num1;             

        switch (operacion) {
            case '+': resultado = num1 + num2; break;
            case '-': resultado = num1 - num2; break;
            case 'x': resultado = num1 * num2; break;
            case '÷': resultado = num1 / num2; break;
        }

        visor.textContent = resultado;
        primerNumero = resultado.toString();
        segundoNumero = '';
    }

   
    else if (resultado !== null && ultimoSegundoNumero !== null && operacion !== '') {

        switch (operacion) {
            case '+': resultado += ultimoSegundoNumero; break;
            case '-': resultado -= ultimoSegundoNumero; break;
            case 'x': resultado *= ultimoSegundoNumero; break;
            case '÷': resultado /= ultimoSegundoNumero; break;
        }

        visor.textContent = resultado;
        primerNumero = resultado.toString();
    }
});
botonC.addEventListener('click', () => {
    primerNumero = '';
    segundoNumero = '';
    operacion = '';
    visor.textContent = '0';
});

