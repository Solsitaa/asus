variables y tipos

//string
let apellido = "Ulloa"; 

// numbers
let edad = 25 ;
let calificacion = 8.7;

//booleanos
let esGraduado = true; 

//null
let correo = null ;

//undefined
let nombre ;

console.log(apellido);
console.log(edad);
console.log(calificacion);
console.log(esGraduado);
console.log(correo);
console.log

//operadores
()
! // es un not, invierte
* / %
+ -
== !== >= <= >< //operadores relacionales,
&& || // y o, (con 1 de estos verdadero, todo true, con el o), con el y es 1 falso, todo false
=

// condicionales

let calificacion = 9.6
if (calificacion>=8.0){
    console.log("Felicitaciones, aprobaste")
    if (calificacion===10.0){
        console.log("Aprobaste con nota maxima con nota:" calificacion)
    }
    else (calificacion <=7.9){
        console.log("no aprobaste, vuelve a intentarlo")
    }
}
//arreglos

let nombres = ["alex", "javier", "martin"];
nombres.unshift("algo") // agrega elemento al principio
.push //agrega elemente al principio
.pop //elimina el ultimo elemento
.shift // elimina el primer elemento

//ciclos

