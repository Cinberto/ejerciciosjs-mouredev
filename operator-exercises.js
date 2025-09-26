// 1. Crea una variable para cada operación aritmética
let suma = 2+7;
let resta = 10-2;
let multiplicación = 7*9;
let division = 8/2;
let modulo = 10%3;
let exponente = 2**4;

// 2. Crea una variable para cada tipo de operación de asignación,
//    que haga uso de las variables utilizadas para las operaciones aritméticas
let numero = 5
numero +=2;
numero -=1;
numero*=1;
numero/=2;
numero **=4;
numero%2;
// 3. Imprime 5 comparaciones verdaderas con diferentes operadores de comparación

console.log(5 == "5");
console.log(5 === 5);
console.log(5 > 3);
console.log(5 < 6);
console.log(5 >=4);

// 4. Imprime 5 comparaciones falsas con diferentes operadores de comparación
console.log(7 == "5");
console.log(6 === 5);
console.log(2 > 3);
console.log(10 < 6);
console.log(1 >=4);

// 5. Utiliza el operador lógico and
 (isAdmin && isAutenticated);

// 6. Utiliza el operador lógico or
(isRegistered||isGuest);
// 7. Combina ambos operadores lógicos
((isRegistered && isAutenticated) || isGuest);
// 8. Añade alguna negación
(!(isRegistered && isAutenticated) || isGuest);
// 9. Utiliza el operador ternario
(isRegistered ? "Usuario registrado" : "Usted debe registrarse");
// 10. Combina operadores aritméticos, de comparáción y lógicas
((5 + 2 === 7) && (5 > 3) || (2 < 1));