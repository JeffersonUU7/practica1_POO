// // class Estudiante {
// //    private nombre: string;
// //    private readonly carnet: string;
// //     notaFinal: number;

// //     constructor(nombre: string, carnet: string, notaFinal: number) {
// //       this.carnet = carnet;
// //       this.nombre = nombre;
// //       this.notaFinal = notaFinal;
// //     }

// //     mostrarInformacion(): void {
// //         console.log("Estudiantes: " + this.nombre);
// //         console.log("Carnet: " + this.carnet);
// //         console.log("Nota Final: " + this.notaFinal);
// //     }

// //     // nota modificada
// //     actualizarNotaFinal(nota: number): void {
// //         this.notaFinal = nota;
// //         console.log("Nota Final modificada: " + this.notaFinal);
// //     }
// // }
  


// //     const estudiante1 = new Estudiante("Requeno", "20210001", 8);
// //     estudiante1.mostrarInformacion();
// //     estudiante1.actualizarNotaFinal(9);


// class Producto {
//     nombre: string;
//     precio: number;
//     cantidad: number;

//     constructor(nombre: string, precio: number, cantidad: number) {
//         this.nombre = nombre;
//         this.precio = precio;
//         this.cantidad = cantidad;

//     }

//     calcularTotal(): number {
//         return this.precio * this.cantidad;
//     }
//     mostrarDetalle(): void{
//         console.log('Nombre: ' + this.nombre); 
//         if (this.nombre === '') {
//             console.log('Ingrese un nombre');
//         }
       
//         console.log('Precio: ' + this.precio)
//          if (this.precio <=0.50) {
//             console.log('No hay productos disponibles a ese precio');
//         }
//         console.log('Cantidad: ' + this.cantidad);
//         if (this.cantidad <= 0) {
//             console.log('No hay productos disponibles en esa cantidad');
//         }
//         console.log('Total: ' + this.calcularTotal());
//     }
    

// }

// // const producto2 = new Producto("Smartphone", 500, 3);
// // producto2.mostrarDetalle();

// const producto1 = new Producto("Laptop", 1000, 2);
// producto1.mostrarDetalle();

//  //actualizar cantidad con precio 
// producto1.cantidad = 3;
// console.log('Cantidad actualizada: ' + producto1.cantidad);
// producto1.precio = 3000;
// console.log('Precio actualizado: ' + producto1.precio);


//EJERCICIO DE TAREA

//clase empleado

// class Empleado {
//     nombre: string;
//     salarioBase: number;
//     horasTrabajadas: number;
//     tarifaPorHora: number;

//     constructor(nombre: string, salarioBase: number, horasTrabajadas: number, tarifaPorHora: number) {
//         this.nombre = nombre;
//         this.salarioBase = salarioBase;
//         this.horasTrabajadas = horasTrabajadas;
//         this.tarifaPorHora = tarifaPorHora;
//     }

//     calcularSalarioTotal(): number {
//         return this.salarioBase + (this.horasTrabajadas * this.tarifaPorHora);
//     }
// }


// const emp1 = new Empleado("Carlos", 300, 40, 2); 
// console.log("Salario total:", emp1.calcularSalarioTotal());

//clase cuenta bancaria


// class CuentaBancaria {
//     titular: string;
//     saldo: number;

//     constructor(titular: string, saldo: number) {
//         this.titular = titular;
//         this.saldo = saldo;
//     }

//     depositar(cantidad: number): void {
//         this.saldo += cantidad;
//     }

//     retirar(cantidad: number): void {
//         if (cantidad <= this.saldo) {
//             this.saldo -= cantidad;
//         } else {
//             console.log("Fondos insuficientes");
//         }
//     }

//     mostrarSaldo(): void {
//         console.log(`Saldo actual de ${this.titular}: $${this.saldo}`);
//     }
// }


// const cuenta = new CuentaBancaria("Josuee", 500);
// cuenta.depositar(200);
// cuenta.retirar(100);
// cuenta.mostrarSaldo();


//clase vehiculo

// class Vehiculo {
//     marca: string;
//     modelo: string;
//     anio: number;

//     constructor(marca: string, modelo: string, anio: number) {
//         this.marca = marca;
//         this.modelo = modelo;
//         this.anio = anio;
//     }

//     mostrarInfo(): void {
//         console.log(`Vehículo: ${this.marca} ${this.modelo} - Año ${this.anio}`);
//     }
// }

// const carro = new Vehiculo("Toyota", "Corolla", 2020);
// carro.mostrarInfo();


//clase libro
class Libro {
    titulo: string;
    autor: string;
    numeroPaginas: number;

    constructor(titulo: string, autor: string, numeroPaginas: number) {
        this.titulo = titulo;
        this.autor = autor;
        this.numeroPaginas = numeroPaginas;
    }

    mostrarInfo(): void {
        console.log(`Libro: ${this.titulo} | Autor: ${this.autor} | Páginas: ${this.numeroPaginas}`);
    }
}


const libro1 = new Libro("El Principito", "Antoine de Saint-Exupéry", 96);
const libro2 = new Libro("Cien años de soledad", "Gabriel García Márquez", 417);

libro1.mostrarInfo();
libro2.mostrarInfo();




 
    


    

