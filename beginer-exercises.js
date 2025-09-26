// 1. Escribe un comentario en una línea
//comentario en una linea

// 2. Escribe un comentario en varias líneas
/*comentario
en varias
lìneas*/
// 3. Declara variables con valores asociados a todos los datos de tipo primitivos
let nombre = "Luis"; //string
let anio = 25; //number
let numeroGigante = 98324983583452385183238939845983443988353845345394852543985n;
let bigInt = BigInt("1234567890123456789012345678901234567890"); //bigint
let mayorDeEdad = true; //boolean
let symbol = Symbol("mysymbol"); //symbol
let cualquierCosa = null; //null
let undefinedVariable; //undefined

// 4. Imprime por consola el valor de todas las variables
console.log (nombre, anio, numeroGigante, bigInt, mayorDeEdad, symbol, cualquierCosa, undefinedVariable);
// 5. Imprime por consola el tipo de todas las variables
console.log (typeof nombre, typeof anio, typeof numeroGigante, typeof bigInt, typeof mayorDeEdad, typeof symbol, typeof cualquierCosa, typeof undefinedVariable);
// 6. A continuación, modifica los valores de las variables por otros del mismo tipo
nombre = "Cintia";
anio = 2050;
numeroGigante = 985324854892143411234567890123456789012345678901234567890n;
bigInt = BigInt("948528345934529353425812876543210987654321098765432109876543210");
mayorDeEdad = false;
symbol = Symbol("newsymbol");
cualquierCosa = "ahora soy una cadena";
undefinedVariable = "ahora tengo un valor";
// 7. A continuación, modifica los valores de las variables por otros de distinto tipo
nombre = 2;
anio = "string";
numeroGigante = null;
bigInt = undefined;
symbol = true;
mayorDeEdad = BigInt("123456789012345678934582358324590");
cualquierCosa = Symbol("otroSymbol");
undefinedVariable = "ahora soy un string";
// 8. Declara constantes con valores asociados a todos los tipos de datos primitivos
const nombreConstante = "Cintia";
const anioConstante = 30;   
const numeroGiganteConstante = 1234567890123456789012345678901234567890n;
const bigIntConstante = BigInt("9876543210987654321098765432109876543210");
const mayorDeEdadConstante = false;
const symbolConstante = Symbol("newsymbol");
const cualquierCosaConstante = "ahora soy una cadena";
const undefinedVariableConstante = "ahora tengo un valor";
// 9. A continuación, modifica los valores de las constantes
/*nombreConstante = "Jaz";
anioConstante = 45 ;
numeroGiganteConstante = 123456789012345678345678901234567890n;
bigIntConstante = BigInt("9876543210987621098765432109876543210");
mayorDeEdadConstante = true;
symbolConstante = Symbol("symbol");
cualquierCosaConstante = " soy una cadena";
undefinedVariableConstante = "tengo un valor";*/
// 10. Comenta las líneas que produzcan algún tipo de error al ejecutarse