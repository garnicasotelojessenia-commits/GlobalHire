async function  iniciarSesion() {
    var usuario=document.getElementById("usuario").value;
    var contrasena=document.getElementById("contrasena").value;
    var etiquetaError=document.getElementById("errorLogin")

    var credencial={
        username:usuario,
        password:contrasena,
    }

    try{
        var respuesta=await fetch( 'https://dummyjson.com/auth/login', {
  method: "POST",
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(credencial),
    });
    var datos=await respuesta.json();
    console.log("los daros son:" + datos)
    if(respuesta.ok){
        localStorage.setItem("sesionUsuario", JSON.stringify(datos));
        window.open("AdminIndex.html");
        }
        else{
            etiquetaError.innerText="Error:"+ datos.message;
        }
        
    }catch(error){
        etiquetaError.innerText="Error con la conexion del servidor";
        
    }
}