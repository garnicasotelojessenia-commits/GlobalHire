var listaUsuarios = [];

window.onload = function() {
    obtenerUsuarios();
}

async function obtenerUsuarios() {

    var cards = document.getElementById("cardsUsuarios");

    try {

        var respuesta = await fetch(
            'https://api.mockfly.dev/hub/users?_limit=8'
        );

        if (!respuesta.ok) {
            throw new Error("Error al consultar la API");
        }

        var datosUsuarios = await respuesta.json();

        listaUsuarios = datosUsuarios.results;

        mostrarUsuarios();

    } catch (error) {

        cards.innerHTML =
            '<p class="text-danger text-center">' +
            'Error al cargar los usuarios' +
            '</p>';
    }
}

function mostrarUsuarios() {

    var cards = document.getElementById("cardsUsuarios");

    cards.innerHTML = "";

    for (let i = 0; i < listaUsuarios.length; i++) {

        var usuario = listaUsuarios[i];
        var tarjeta = document.createElement("div");
        tarjeta.className = "col";
        tarjeta.innerHTML =

            '<div class="card h-100">' +
             '<img src="img/personas1.jpg" class="card-img-top" style="height:180px; object-fit:cover;">' +
                '<div class="card-body">' +
                    '<h5 class="card-title">' +
                        usuario.firstName +
                    '</h5>' +
                    '<p><strong>Empresa:</strong> ' +
                        usuario.company +
                    '</p>' +
                    '<p><strong>Usuario:</strong> ' +
                        usuario.username +
                    '</p>' +
                    '<p><strong>Correo:</strong> ' +
                        usuario.email +
                    '</p>' +
                    '<p><strong>Ciudad:</strong> ' +
                        usuario.address.city +
                    '</p>' +
                    '<p><strong>País:</strong> ' +
                        usuario.address.country +
                    '</p>' +
                '</div>' +
            '</div>';

        cards.appendChild(tarjeta);
    }
}
