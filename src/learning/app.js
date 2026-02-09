

// 3 formas de definir variables
// var, let y const

var puntaje = 10;

let vidas_jugador_copa_final = 3;
// usar separador CamelCase
let vidasJugadorCopaFinal = 3;
let vidasjugadorcopafinal = 3;


// actualizando variable puntaje
puntaje = 5;
vidasJugadorCopaFinal = 1;


console.log(puntaje)
console.log(vidasJugadorCopaFinal)


const nickname = "henryMatrix0010101";
console.log(nickname)




// tipos de datos que puedes almacenar

// tipo de dato "String"
let email = "henry@gmail.com";

// tipo de dato "Number"
let edad = 30;

// tipo de dato "Boolean"
let esMayorDeEdad = true;

// tipo de dato "Null"
let direccion = null;

// tipo de dato "Undefined"
let telefono;

// tipo de dato "Object"
const persona = {
    nombre: "Henry",
    edad: 15,
    esMayorDeEdad: false,
    direccion: null,
    telefono: undefined,
    testPersonalidad: {
        extrovertido: true,
        introvertido: false,
        ambivertido: false   
    },
    Hobby: ["programar", "jugar videojuegos", "leer libros"],
    // programarHernando: function,
    // saludar: function
};


persona.nombre = "Hernando";
persona.edad = 16;
persona.esMayorDeEdad = true;
persona.direccion = "Calle Falsa 123";
persona.telefono = "555-1234";


console.log(persona)

// tipo de dato "Array"
const frutas = ["manzana", "banana", "naranja", "uva"];

// console.log(frutas[0])
// console.log(frutas[1])

frutas[0] = "pera";
frutas[1] = "sandía";

console.log(frutas)