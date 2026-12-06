
var listaEmpleos = [];
var sesionUsuario = null;

window.onload = function(){
    var datosUsuarios = localStorage.getItem("sesionUsuario");
    console.log(datosUsuarios);

    if(datosUsuarios == null){
        window.location.href = 'index.html';
    }else{
        sesionUsuario = JSON.parse(datosUsuarios);
        document.getElementById("bienvenidaUsuario").innerText =
        "Bienvenido(a): " + sesionUsuario.firstName + " " + sesionUsuario.lastName;

        obtenerUsuarios();
    }
}


async function guardarUsuarios() {
    var nombre = document.getElementById("nombre").value;
    var nomUser = document.getElementById("username").value;
    var correo = document.getElementById("correo").value;
    var pais = document.getElementById("pais").value;
    var compania = document.getElementById("compania").value;
    var id = document.getElementById("usuarioId").value;

    if(nombre.trim() == "" || nomUser.trim() == "" ||
       correo.trim() == "" || pais.trim() == "" ||
       compania.trim() == "") {
        alert("Error");
        return;
    }

    var usuarios = {
        firstName: nombre,
        username: nomUser,
        email: correo,
        address: {
            country: pais
        },
        company: {
            name: compania
        }
    };

    if(id == "") {
        var respuesta = await fetch('https://api.mockfly.dev/hub/users', {
            method: "POST",
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(usuarios)
        });

        var datosNuevoP = await respuesta.json();

        var nuevoUsuario = {
            id: datosNuevoP.id,
            firstName: usuarios.firstName,
            username: usuarios.username,
            email: usuarios.email,
            address: usuarios.address,
            company: usuarios.company
        };

        listaEmpleos.unshift(nuevoUsuario);

        alert("Agregado correctamente");
    }
    else {
        var respuesta = await fetch("https://api.mockfly.dev/hub/users/" + id, {
            method: "PUT",
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(usuarios)
        });

        var usuarioActualizado = await respuesta.json();

        for(let i = 0; i < listaEmpleos.length; i++) {
            if(listaEmpleos[i].id == id) {
                listaEmpleos[i].firstName = usuarios.firstName;
                listaEmpleos[i].username = usuarios.username;
                listaEmpleos[i].email = usuarios.email;
                listaEmpleos[i].address.country = usuarios.address.country;
                listaEmpleos[i].company.name = usuarios.company.name;
            }
        }

        alert("Se actualizó con éxito");
    }

    mostrarUsuarios();
}


async function obtenerUsuarios() {
    var respuesta = await fetch('https://api.mockfly.dev/hub/users?_limit=10');
    var datosEmpleos = await respuesta.json();

    listaEmpleos = datosEmpleos.results;

    console.log(listaEmpleos);

    mostrarUsuarios();
}
async function eliminar(id) {
    var confirmar = confirm("¿Estás seguro que deseas eliminar el usuario con id: " + id + "?");
    if (!confirmar) return;

    var respuesta = await fetch("https://api.mockfly.dev/hub/users/" + id, {
        method: "DELETE",
        headers: {
            "Authorization": "Bearer " + sesionUsuario.accessToken
        }
    });

    if (respuesta.ok) {
        var nuevoArreglo = [];
        for (let i = 0; i < listaEmpleos.length; i++) {
            if (listaEmpleos[i].id != id) {
                nuevoArreglo.push(listaEmpleos[i]);
            }
        }
        listaEmpleos = nuevoArreglo;
        mostrarUsuarios();
    }
}

function actualizar(id) {
    for (let i = 0; i < listaEmpleos.length; i++) {
        if (listaEmpleos[i].id == id) {
            document.getElementById("nombre").value = listaEmpleos[i].firstName;
            document.getElementById("username").value = listaEmpleos[i].username;
            document.getElementById("correo").value = listaEmpleos[i].email;
            document.getElementById("pais").value = listaEmpleos[i].address.country;
            document.getElementById("compania").value = listaEmpleos[i].company.name;
            document.getElementById("usuarioId").value = listaEmpleos[i].id;

            document.getElementById("btnAgregar").innerText = "Actualizar";
            document.getElementById("tituloForm").innerText = "Actualizar Datos";

            var modalEl = document.getElementById("myModal");
            bootstrap.Modal.getOrCreateInstance(modalEl).show();
            break;
        }
    }
}
function mostrarUsuarios() {
    var tbody = document.getElementById("tablaUsuarios");
    tbody.innerHTML = '';

    for(let i = 0; i < listaEmpleos.length; i++) {
        var user = listaEmpleos[i];

        var fila = document.createElement("tr");

        fila.innerHTML =
        '<td>' + user.id + '</td>' +
        '<td>' + user.firstName + '</td>' +
        '<td>' + user.username + '</td>' +
        '<td>' + user.email + '</td>' +
        '<td>' + user.address.country + '</td>' +
        '<td>' + user.company.name + '</td>' +
        '<td>' +
        '<div class="d-flex justify-content-center">' +
        '<button type="button" class="btn btn-outline-success btn-sm m-1" onclick="actualizar(' + user.id + ')">Actualizar</button>' +
        '<button type="button" class="btn btn-outline-danger btn-sm m-1" onclick="eliminar(' + user.id + ')">Eliminar</button>' +
        '</div>' +
        '</td>';

        tbody.appendChild(fila);
    }
}

function abrirModalAgregar() {
    document.getElementById("usuarioId").value = "";
    document.getElementById("nombre").value = "";
    document.getElementById("username").value = "";
    document.getElementById("correo").value = "";
    document.getElementById("pais").value = "";
    document.getElementById("compania").value = "";
    document.getElementById("btnAgregar").innerText = "Guardar usuario";
    document.getElementById("tituloForm").innerText = "Registrar usuario";
}
function cerrarSesion(){
    localStorage.removeItem("sesionUsuario");
    window.location.href="index.html";
}
