let operacionActual = '0';
let operacionAnterior = '';
let operador = null;

const displayActual = document.getElementById('operacion-actual');
const displayAnterior = document.getElementById('operacion-anterior');

function actualizarDisplay() {
    displayActual.textContent = operacionActual;
    if (operacionAnterior && operador) {
        displayAnterior.textContent = `${operacionAnterior} ${operador}`;
    } else {
        displayAnterior.textContent = operacionAnterior;
    }
}

function agregarNumero(numero) {
    if (numero === '.' && operacionActual.includes('.')) return;
    
    if (operacionActual === '0' && numero !== '.') {
        operacionActual = numero;
    } else {
        operacionActual += numero;
    }
    
    actualizarDisplay();
}

function agregarOperador(op) {
    if (operador !== null && operacionAnterior !== '') {
        calcular();
    }
    
    operador = op;
    operacionAnterior = operacionActual;
    operacionActual = '0';
    actualizarDisplay();
}

function calcular() {
    if (operador === null || operacionAnterior === '') return;
    
    let resultado;
    const anterior = parseFloat(operacionAnterior);
    const actual = parseFloat(operacionActual);
    
    if (isNaN(anterior) || isNaN(actual)) return;
    
    switch (operador) {
        case '+':
            resultado = anterior + actual;
            break;
        case '-':
            resultado = anterior - actual;
            break;
        case '×':
            resultado = anterior * actual;
            break;
        case '÷':
            if (actual === 0) {
                alert('No se puede dividir entre cero');
                limpiarTodo();
                return;
            }
            resultado = anterior / actual;
            break;
        default:
            return;
    }
    
    resultado = Math.round(resultado * 10000000000) / 10000000000;
    
    operacionActual = resultado.toString();
    operador = null;
    operacionAnterior = '';
    actualizarDisplay();
}

function limpiarTodo() {
    operacionActual = '0';
    operacionAnterior = '';
    operador = null;
    actualizarDisplay();
}

function borrar() {
    if (operacionActual.length === 1 || operacionActual === '0') {
        operacionActual = '0';
    } else {
        operacionActual = operacionActual.slice(0, -1);
    }
    actualizarDisplay();
}

document.addEventListener('keydown', function(event) {
    if (event.key >= 0 && event.key <= 9) {
        agregarNumero(event.key);
    }
    if (event.key === '.') {
        agregarNumero('.');
    }
    if (event.key === '+' || event.key === '-') {
        agregarOperador(event.key);
    }
    if (event.key === '*') {
        agregarOperador('×');
    }
    if (event.key === '/') {
        event.preventDefault();
        agregarOperador('÷');
    }
    if (event.key === 'Enter' || event.key === '=') {
        event.preventDefault();
        calcular();
    }
    if (event.key === 'Escape') {
        limpiarTodo();
    }
    if (event.key === 'Backspace') {
        event.preventDefault();
        borrar();
    }
});

actualizarDisplay();
