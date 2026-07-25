/*
=========================================
Evaluación Final - Módulo 4

Alumno: Nicolás Cifuentes
Asignatura: Desarrollo Web

Consumo de API utilizando XMLHttpRequest
Aplicación desarrollada con Programación
Orientada a Objetos (POO).
=========================================
*/

class AdministradorUsuarios {

    constructor() {

        this.usuarios = [];

        const xhr = new XMLHttpRequest();

        xhr.open("GET", "https://jsonplaceholder.typicode.com/users");

        xhr.onload = () => {

            if (xhr.status === 200) {

                this.usuarios = JSON.parse(xhr.responseText);
                console.log("Usuarios cargados correctamente");

            } else {

                console.log("Error al cargar los usuarios");

            }

        };

        xhr.send();

    }

    // 1. Listar los nombres de todos los usuarios
    listarNombres() {

        console.clear();
        console.log("===== LISTA DE USUARIOS =====");

        this.usuarios.forEach(usuario => {
            console.log(usuario.name);
        });

    }

    // 2. Mostrar información básica
    buscarUsuarioBasico() {

        const nombre = prompt("Ingrese el nombre del usuario:");

        if (!nombre) return;

        const usuario = this.usuarios.find(
            u => u.name.toLowerCase() === nombre.toLowerCase()
        );

        console.clear();

        if (usuario) {

            console.log("===== INFORMACIÓN BÁSICA =====");
            console.log("Nombre:", usuario.name);
            console.log("Username:", usuario.username);
            console.log("Correo:", usuario.email);

        } else {

            console.log("Usuario no encontrado.");

        }

    }

    // 3. Mostrar dirección
    buscarDireccion() {

        const nombre = prompt("Ingrese el nombre del usuario:");

        if (!nombre) return;

        const usuario = this.usuarios.find(
            u => u.name.toLowerCase() === nombre.toLowerCase()
        );

        console.clear();

        if (usuario) {

            console.log("===== DIRECCIÓN =====");
            console.log("Calle:", usuario.address.street);
            console.log("Suite:", usuario.address.suite);
            console.log("Ciudad:", usuario.address.city);
            console.log("Código Postal:", usuario.address.zipcode);
            console.log("Latitud:", usuario.address.geo.lat);
            console.log("Longitud:", usuario.address.geo.lng);

        } else {

            console.log("Usuario no encontrado.");

        }

    }

    // 4. Mostrar información avanzada
    buscarInformacionAvanzada() {

        const nombre = prompt("Ingrese el nombre del usuario:");

        if (!nombre) return;

        const usuario = this.usuarios.find(
            u => u.name.toLowerCase() === nombre.toLowerCase()
        );

        console.clear();

        if (usuario) {

            console.log("===== INFORMACIÓN AVANZADA =====");
            console.log("Teléfono:", usuario.phone);
            console.log("Sitio Web:", usuario.website);

            console.log("Compañía:");
            console.log("Nombre:", usuario.company.name);
            console.log("Catch Phrase:", usuario.company.catchPhrase);
            console.log("BS:", usuario.company.bs);

        } else {

            console.log("Usuario no encontrado.");

        }

    }

    // 5. Listar compañías y catchPhrase
    listarCompanias() {

        console.clear();
        console.log("===== COMPAÑÍAS =====");

        this.usuarios.forEach(usuario => {

            console.log("----------------------------");
            console.log("Compañía:", usuario.company.name);
            console.log("Catch Phrase:", usuario.company.catchPhrase);

        });

    }

    // 6. Listar usuarios ordenados
    ordenarUsuarios() {

        const ordenados = [...this.usuarios];

        ordenados.sort((a, b) => a.name.localeCompare(b.name));

        console.clear();
        console.log("===== USUARIOS ORDENADOS =====");

        ordenados.forEach(usuario => {
            console.log(usuario.name);
        });

    }

}

const usuarios = new AdministradorUsuarios();