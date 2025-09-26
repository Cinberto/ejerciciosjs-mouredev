
// 1. Imprime por consola tu nombre si una variable toma su valor
let nombre = "Cintia";
if (nombre === "Cintia") {
    console.log(`El nombre es ${nombre}`);
}
// 2. Imprime por consola un mensaje si el usuario y contraseña concide con unos establecidos
let usuario = roberto
let contrasenia = 1234
if( usuario === "roberto" && contrasenia === 1234) {
    console.log("Bienvenido al mundo javascript!");
}
// 3. Verifica si un número es positivo, negativo o cero e imprime un mensaje
let numero = 6;
if (numero % 2 === 0) {
console.log (`El número es positivo`);
}
else if (numero % 2 === 1) {
    console.log (`El número es negativo`);
}
else {
    console.log (`El número es cero`);
}


// 4. Verifica si una persona puede votar o no (mayor o igual a 18) e indica cuántos años le faltan
let edad = 5;
if (edad > 18) {
    console.log ("La persona puede votar");
}
    else {
        console.log (`Eres menor de edad, te faltan ${18 - edad} años para votar`);
    }



// 5. Usa el operador ternario para asignar el valor "adulto" o "menor" a una variable
//    dependiendo de la edad 

let edadPersona = (edad > 18) ? "adulto" : "menor";
console.log(edadPersona);

// 6. Muestra en que estación del año nos encontramos dependiendo del valor de una variable "mes"
let mes = 'enero';

if (mes === 'enero' || mes === 'febrero' || mes === 'diciembre') {
    console.log ( "Estamos en verano");
}
else if (mes === 'marzo' || mes === 'abril' || mes === 'mayo') { 
    console.log ("estamos en otono");
}
else if (mes === 'junio' || mes === 'julio' ||mes === 'agosto') {
    console.log ("estamos en invierno");
}
else {
    console.log ("estamos en primavera");
}
// 7. Muestra el número de días que tiene un mes dependiendo de la variable del ejercicio anterior

if(mes === "Enero" || mes === "marzo " || mes === "mayo" || mes === "julio" || mes === "agosto" || mes === "octubre" || mes === "diciembre") {
    console.log("Este mes tiene 31 días");
}
else if (mes === "abril" || mes === "junio" || mes === "septiembre" || mes === "noviembre") {
    console.log("Este mes tiene 30 días");
}
else {
    console.log("Febrero tiene 28 o 29 días");
}

// switch

// 8. Usa un switch para imprimir un mensaje de saludo diferente dependiendo del idioma
let saludo = "Español";
let saludoIdioma;

switch (saludo) {
    case "Español":
        saludoIdioma = "Hola, ¿cómo estás?";
        break;
    case "Inglés":
        saludoIdioma = "Hello, how are you?";
        break;
    case "Francés":
        saludoIdioma = "Bonjour, comment ça va?";
        break;
    case "Alemán":
        saludoIdioma = "Hallo, wie geht's dir?";
        break;  
    case "Japonés":
        saludoIdioma = "konnichiwa, o-genki desu ka?";
        break;
    case "Chino":
        saludoIdioma = "Nǐ hǎo, nǐ hǎo ma?";
        break;
    default:
        saludoIdioma = "Idioma no reconocido";
}


// 9. Usa un switch para hacer de nuevo el ejercicio 6
let estacion;
switch (mes) {
    case "enero":
    case "febrero":
    case "diciembre":
        estacion = "verano";
        break;
    case "marzo":
    case "abril":
    case "mayo":
        estacion = "otoño";
        break;
    case "junio":
    case "julio":
    case "agosto":
        estacion = "invierno";
        break;
    case "septiembre":
    case "octubre":
    case "noviembre":
        estacion = "primavera";
        break;
    default: 
        estacion = "No ingresaste un mes"; 
}
// 10. Usa un switch para hacer de nuevo el ejercicio 7
let dias;
switch (mes) {
    case "Enero":
    case "marzo":
    case "mayo":
    case "julio":
        dias = 31;
        break;
    case "abril":
    case "junio":
    case "septiembre":
    case "noviembre":
        dias = 30;
        break;
        case "febrero":
        dias = "28 o 29";
        break;
    default:
        dias = "No ingresaste un mes válido";
}