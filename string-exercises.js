// 1. Concatena dos cadenas de texto
let textoA = "Adios";
let textoB ="amiga!";
console.log(textoA + " " + textoB);
// 2. Muestra la longitud de una cadena de texto
console.log(textoA.length)

// 3. Muestra el primer y último carácter de un string
console.log(textoA[0]);
console.log(textoA[5]);
// 4. Convierte a mayúsculas y minúsculas un string
console.log(textoA.toUpperCase());
console.log(textoA.toLowerCase());
// 5. Crea una cadena de texto en varias líneas
let textoC = `Hola
            todo bien?`;
// 6. Interpola el valor de una variable en un string
let nombre = "Cintia";
console.log(`hola, ${nombre}`);

// 7. Reemplaza todos los espacios en blanco de un string por guiones
let frase = "estoy en un mundo perdido";
console.log(frase.replaceAll(" ", "-"));

// 8. Comprueba si una cadena de texto contiene una palabra concreta
console.log(frase.includes("avión"));
// 9. Comprueba si dos strings son iguales
console.log(textoA === textoC);

// 10. Comprueba si dos strings tienen la misma longitud
console.log(textoA.length === frase.length);