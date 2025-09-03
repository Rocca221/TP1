// let secreto = Math.floor(Math.random() * 100) + 1;
// console.log(secreto);
// let numero;
// while (secreto!=numero){
// let numero = parseInt(prompt("Ingrese un número"));
// if (numero>secreto){
//     console.log("el numero es mayor")
// }
// else if(numero<secreto){
//     console.log("el numero es menor")
// }
// else{
//     console.log("Lo lograse! conseguiste adivinar el numero");
//     break;
// }
// }





// let carrito = [];

// // Función para mostrar el menú
// function menu() {
//     let opcion = prompt(
//         "Menú Carrito:\n1. Agregar producto\n2. Mostrar total\n3. Vaciar carrito\n4. Salir"
//     );
//     return opcion;
// }

// // Función para agregar producto
// function agregarProducto() {
//     let entrada = prompt("Ingrese producto y precio separados por coma (Ej: Camisa, 5000)");
//     if (entrada) {
//         let partes = entrada.split(","); // separa por coma
//         let nombre = partes[0].trim();
//         let precio = Number(partes[1].trim());
//         carrito.push({ nombre, precio }); // agregamos como objeto
//         alert(nombre + " agregado al carrito por $" + precio);
//         console.log(nombre + " agregado al carrito por $ "+precio)
//     }
// }

// // Función para mostrar total
// function mostrarTotal() {
//     if (carrito.length === 0) {
//         alert("El carrito está vacío");
//         return;
//     }
//     let total = carrito.reduce((acc, producto) => acc + producto.precio, 0);
//     let lista = carrito.map(p => p.nombre + ": $" + p.precio).join("\n");
//     alert("Productos en carrito:\n" + lista + "\nTotal: $" + total);
//     console.log("Productos en carrito:\n" + lista + "\nTotal: $"  +total)
// }

// // Función para vaciar carrito
// function vaciarCarrito() {
//     carrito = [];
//     alert("Carrito vaciado");
//     console.log("carrito vaciado")
// }

// // Bucle principal
// let salir = false;
// while (!salir) {
//     let opcion = menu();
//     switch (opcion) {
//         case "1":
//             agregarProducto();
//             break;
//         case "2":
//             mostrarTotal();
//             break;
//         case "3":
//             vaciarCarrito();
//             break;
//         case "4":
//             salir = true;
//             alert("Gracias por usar el carrito!");
//             console.log("SALISTE")
//             break;
//         default:
//             alert("Opción inválida");
//     }
// }







// // Pedimos la jugada del usuario
// let usuario = prompt("Elige: piedra, papel o tijera").toLowerCase();

// // Generamos jugada aleatoria de la computadora
// let opciones = ["piedra", "papel", "tijera"];
// let computadora = opciones[Math.floor(Math.random() * 3)];

// // Mostramos las elecciones
// console.log("Usuario: " + usuario);
// console.log("Computadora: " + computadora);

// // Decidir ganador
// if (usuario === computadora) {
//     console.log("Empate!");
// } else if (
//     (usuario === "piedra" && computadora === "tijera") ||
//     (usuario === "papel" && computadora === "piedra") ||
//     (usuario === "tijera" && computadora === "papel")
// ) {
//     console.log("¡Ganaste!");
// } else {
//     console.log("Perdiste :(");
// }






// let input1 = document.getElementById("num1");
// let input2 = document.getElementById("num2");
// let resultado = document.getElementById("resultado");

// document.getElementById("suma").addEventListener("click", function() {
//     resultado.textContent = Number(input1.value) + Number(input2.value);
// });

// document.getElementById("resta").addEventListener("click", function() {
//     resultado.textContent = Number(input1.value) - Number(input2.value);
// });

// document.getElementById("multiplica").addEventListener("click", function() {
//     resultado.textContent = Number(input1.value) * Number(input2.value);
// });

// document.getElementById("divide").addEventListener("click", function() {
//     resultado.textContent = Number(input1.value) / Number(input2.value);
// });






// let tareas = [];
// let lista = document.getElementById("listaTareas");

// document.getElementById("agregar").addEventListener("click", function() {
//     let tareaInput = document.getElementById("tareaInput");
//     let tarea = tareaInput.value;
    
//     if(tarea !== "") {
//         tareas.push(tarea);
//         console.log("Tarea agregada:", tarea); // 👈 ver en consola

//         let li = document.createElement("li");

//         // Texto de la tarea
//         let span = document.createElement("span");
//         span.textContent = tarea;
//         span.addEventListener("click", function() {
//             span.classList.toggle("hecha"); // marcar como completada
//         });

//         // Botón para eliminar
//         let botonEliminar = document.createElement("button");
//         botonEliminar.textContent = "Eliminar";
//         botonEliminar.style.marginLeft = "10px";
//         botonEliminar.addEventListener("click", function() {
//             lista.removeChild(li); // elimina del DOM
//             tareas = tareas.filter(t => t !== tarea); // elimina del array
//             console.log("Tarea eliminada:", tarea);
//         });

//         li.appendChild(span);
//         li.appendChild(botonEliminar);
//         lista.appendChild(li);

//         tareaInput.value = ""; // limpiar input
//     }
// });
