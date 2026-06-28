// https://developer.mozilla.org/es/docs/Web/JavaScript

// Tipos de comentarios.

// Comentario de una linea.

/* 
Comentario de
multiples
lineas.
*/

/*
Hay una convencion no inerente del lenguaje pero ampliamente
usada por la comunidad y reconocida por VSCODE y diferentes
IDES para documentar funciones, clases y modulos.
*/

/**
 * Suma de dos numeros.
 * @param {number} a - Primer numero.
 * @param {number} b - Segundo numero.
 * @returns {number} La suma de a y b.
 */

function sumar(a, b){
    return a + b
}


// Creando una variable.
let myVariable  // Se usa cuand necesitas reasignar un valor.

// Constantes.
const persona = {nombre: 'Jhon'}
persona.nombre = 'Alexsander' // Permite mutar su contenido.
// Pero no permite reasignarse.
// persona = {} // TypeError: Assignment to constant variable.


// Tipos de datos primitivos.

// String - Cadenas de texto.
const nombre = 'Jhon'
const apellido = "Mejia"

// Number - Tipo numerico.
const entero = 42
const decimal = 3.14
const negativo = -10
const especial = Infinity // -infinity
const noEsUnNumero = NaN

// Bigint - Numeros enteros muy grandes.
const valorGrande = 9007199254740991n; // se agrega "n" al final

// Boolean - Verdadero o falso.
const verdadero = true
const falso = false

// Undefined -> Variable declarada pero sin valor asignado.
let x
console.log(x) // Undefined

// Null -> Ausencia de valor intencional.
let dato = null

// Symbol -> Valor unico e irrepetible.
const id1 = Symbol("id")
const id2 = Symbol("id")
console.log(id1 === id2) // false, son distintos por ser irrepetibles.

// typeof -> Identificar el tipo de dato.
typeof "hola"     // "string"
typeof 42         // "number"
typeof true       // "boolean"
typeof undefined  // "undefined"
typeof null       // "object"  -- bug histórico de JS
typeof Symbol()   // "symbol"
typeof 10n        // "bigint"

console.log('Hola, JavaScript')