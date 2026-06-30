//====================================================
// LICORERA ALEJANDRÍA
// Sistema desarrollado por Lina María Quintero
//====================================================

//===========================
// VARIABLES GLOBALES
//===========================

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

let usuarioActivo = JSON.parse(localStorage.getItem("usuarioActivo")) || null;


//===========================
// GUARDAR INFORMACIÓN
//===========================

function guardarCarrito(){

    localStorage.setItem("carrito",JSON.stringify(carrito));

}

function guardarUsuarios(){

    localStorage.setItem("usuarios",JSON.stringify(usuarios));

}

function guardarSesion(){

    localStorage.setItem("usuarioActivo",JSON.stringify(usuarioActivo));

}


//===========================
// MENSAJES
//===========================

function mostrarMensaje(id,texto,color){

    let mensaje=document.getElementById(id);

    if(!mensaje) return;

    mensaje.innerHTML=texto;

    mensaje.style.color=color;

    mensaje.style.fontWeight="bold";

    mensaje.style.marginTop="15px";

}


//===========================
// FORMATEAR MONEDA
//===========================

function pesos(valor){

    return "$"+valor.toLocaleString("es-CO");

}


//===========================
// BUSCAR PRODUCTO
//===========================

function buscarProducto(nombre){

    return carrito.find(producto=>producto.nombre===nombre);

}


//===========================
// CONTADOR CARRITO
//===========================

function totalProductos(){

    let total=0;

    carrito.forEach(producto=>{

        total+=producto.cantidad;

    });

    return total;

}

//====================================================
// PRODUCTOS
//====================================================

// Agregar un producto al carrito
function agregarProducto(nombre, precio){

    let producto = buscarProducto(nombre);

    if(producto){

        producto.cantidad++;

    }else{

        carrito.push({

            nombre:nombre,
            precio:precio,
            cantidad:1

        });

    }

    guardarCarrito();

    alert("✅ "+nombre+" agregado correctamente al carrito.");

}


//====================================================
// CALCULAR TOTAL
//====================================================

function calcularTotal(){

    let total=0;

    carrito.forEach(producto=>{

        total += producto.precio * producto.cantidad;

    });

    return total;

}


//====================================================
// MOSTRAR CARRITO
//====================================================

function mostrarCarrito(){

    let contenedor=document.getElementById("listaCarrito");

    if(!contenedor){

        return;

    }

    contenedor.innerHTML="";

    if(carrito.length==0){

        contenedor.innerHTML=`

        <div class="card">

            <h3>🛒 Carrito vacío</h3>

            <p>No existen productos agregados.</p>

        </div>

        `;

        let total=document.getElementById("totalCarrito");

        if(total){

            total.innerHTML="";

        }

        return;

    }

    carrito.forEach((producto,index)=>{

        contenedor.innerHTML += `

        <div class="card">

            <h3>${producto.nombre}</h3>

            <p><b>Precio:</b> ${pesos(producto.precio)}</p>

            <p><b>Cantidad:</b> ${producto.cantidad}</p>

            <br>

            <button onclick="sumarCantidad(${index})">
            ➕
            </button>

            <button onclick="restarCantidad(${index})">
            ➖
            </button>

            <button onclick="eliminarProducto(${index})">
            🗑
            </button>

        </div>

        <br>

        `;

    });

    let total=document.getElementById("totalCarrito");

    if(total){

        total.innerHTML="<h2>Total: "+pesos(calcularTotal())+"</h2>";

    }

}



//====================================================
// AUMENTAR CANTIDAD
//====================================================

function sumarCantidad(indice){

    carrito[indice].cantidad++;

    guardarCarrito();

    mostrarCarrito();

}



//====================================================
// DISMINUIR CANTIDAD
//====================================================

function restarCantidad(indice){

    carrito[indice].cantidad--;

    if(carrito[indice].cantidad<=0){

        carrito.splice(indice,1);

    }

    guardarCarrito();

    mostrarCarrito();

}



//====================================================
// ELIMINAR PRODUCTO
//====================================================

function eliminarProducto(indice){

    if(confirm("¿Desea eliminar este producto?")){

        carrito.splice(indice,1);

        guardarCarrito();

        mostrarCarrito();

    }

}



//====================================================
// VACIAR CARRITO
//====================================================

function vaciarCarrito(){

    if(confirm("¿Desea vaciar completamente el carrito?")){

        carrito=[];

        guardarCarrito();

        mostrarCarrito();

    }

}



//====================================================
// FINALIZAR PEDIDO
//====================================================

function finalizarCompra(){

    if(carrito.length==0){

        alert("⚠ No existen productos en el carrito.");

        return;

    }

    alert("🎉 Pedido realizado correctamente.\n\nGracias por comprar en Licorera Alejandría.");

    carrito=[];

    guardarCarrito();

    mostrarCarrito();

}

//====================================================
// INICIALIZAR APLICACIÓN
//====================================================

document.addEventListener("DOMContentLoaded", iniciarSistema);

function iniciarSistema(){

    // Si existe el carrito en la página
    if(document.getElementById("listaCarrito")){

        mostrarCarrito();

    }

    // Si existe la fecha en reportes
    mostrarFecha();

    // Mostrar usuario activo
    mostrarUsuario();

}



//====================================================
// FECHA ACTUAL
//====================================================

function mostrarFecha(){

    let fecha=document.getElementById("fechaActual");

    if(fecha){

        let hoy=new Date();

        fecha.innerHTML=
        hoy.toLocaleDateString("es-CO");

    }

}



//====================================================
// USUARIO ACTIVO
//====================================================

function mostrarUsuario(){

    let usuario=document.getElementById("usuarioActivo");

    if(usuario && usuarioActivo){

        usuario.innerHTML=
        "Bienvenido, "+usuarioActivo.nombre;

    }

}



//====================================================
// CERRAR SESIÓN
//====================================================

function cerrarSesion(){

    if(confirm("¿Desea cerrar sesión?")){

        localStorage.removeItem("usuarioActivo");

        window.location="login.html";

    }

}



//====================================================
// LIMPIAR FORMULARIOS
//====================================================

function limpiarFormularioRegistro(){

    let ids=[
        "nombre",
        "correo",
        "telefono",
        "password",
        "confirmar"
    ];

    ids.forEach(function(id){

        let campo=document.getElementById(id);

        if(campo){

            campo.value="";

        }

    });

}



function limpiarFormularioLogin(){

    let ids=[

        "correoLogin",
        "passwordLogin"

    ];

    ids.forEach(function(id){

        let campo=document.getElementById(id);

        if(campo){

            campo.value="";

        }

    });

}



//====================================================
// VALIDAR CORREO
//====================================================

function correoValido(correo){

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);

}



//====================================================
// VALIDAR TELÉFONO
//====================================================

function telefonoValido(numero){

    return /^[0-9]{10}$/.test(numero);

}



//====================================================
// VALIDAR NOMBRE
//====================================================

function nombreValido(nombre){

    return /^[A-Za-zÁÉÍÓÚáéíóúÑñ ]+$/.test(nombre);

}
//====================================================
// REGISTRO DE USUARIOS
//====================================================

function registrarUsuario(){

    let nombre=document.getElementById("nombre").value.trim();

    let correo=document.getElementById("correo").value.trim().toLowerCase();

    let telefono=document.getElementById("telefono").value.trim();

    let password=document.getElementById("password").value;

    let confirmar=document.getElementById("confirmar").value;



    //=========================
    // VALIDACIONES
    //=========================

    if(nombre==""){

        mostrarMensaje("mensajeRegistro","Ingrese el nombre.","red");
        return;

    }

    if(!nombreValido(nombre)){

        mostrarMensaje("mensajeRegistro","El nombre solo puede contener letras.","red");
        return;

    }

    if(correo==""){

        mostrarMensaje("mensajeRegistro","Ingrese el correo electrónico.","red");
        return;

    }

    if(!correoValido(correo)){

        mostrarMensaje("mensajeRegistro","Correo electrónico inválido.","red");
        return;

    }

    if(telefono==""){

        mostrarMensaje("mensajeRegistro","Ingrese el teléfono.","red");
        return;

    }

    if(!telefonoValido(telefono)){

        mostrarMensaje("mensajeRegistro","El teléfono debe tener exactamente 10 números.","red");
        return;

    }

    if(password.length<8){

        mostrarMensaje("mensajeRegistro","La contraseña debe tener mínimo 8 caracteres.","red");
        return;

    }

    if(password!=confirmar){

        mostrarMensaje("mensajeRegistro","Las contraseñas no coinciden.","red");
        return;

    }



    //=========================
    // CORREO REPETIDO
    //=========================

    let existe=usuarios.find(usuario=>usuario.correo===correo);

    if(existe){

        mostrarMensaje("mensajeRegistro","Este correo ya se encuentra registrado.","orange");

        return;

    }



    //=========================
    // CREAR USUARIO
    //=========================

    usuarios.push({

        nombre:nombre,

        correo:correo,

        telefono:telefono,

        password:password

    });



    guardarUsuarios();



    mostrarMensaje(

        "mensajeRegistro",

        "✅ Usuario registrado correctamente.",

        "green"

    );



    limpiarFormularioRegistro();



    setTimeout(function(){

        window.location="login.html";

    },1800);

}

//====================================================
// INICIO DE SESIÓN
//====================================================

function iniciarSesion(){

    let correo = document.getElementById("correoLogin").value.trim().toLowerCase();

    let password = document.getElementById("passwordLogin").value;

    //=========================
    // VALIDACIONES
    //=========================

    if(correo==""){

        mostrarMensaje(
            "mensajeLogin",
            "Ingrese el correo electrónico.",
            "red"
        );

        return;

    }

    if(!correoValido(correo)){

        mostrarMensaje(
            "mensajeLogin",
            "Correo electrónico inválido.",
            "red"
        );

        return;

    }

    if(password==""){

        mostrarMensaje(
            "mensajeLogin",
            "Ingrese la contraseña.",
            "red"
        );

        return;

    }

    //=========================
    // BUSCAR USUARIO
    //=========================

    let usuario = usuarios.find(function(u){

        return u.correo===correo && u.password===password;

    });

    if(!usuario){

        mostrarMensaje(
            "mensajeLogin",
            "Correo o contraseña incorrectos.",
            "red"
        );

        return;

    }

    //=========================
    // GUARDAR SESIÓN
    //=========================

    usuarioActivo = usuario;

    guardarSesion();

    mostrarMensaje(
        "mensajeLogin",
        "✅ Inicio de sesión exitoso.",
        "green"
    );

    limpiarFormularioLogin();

    setTimeout(function(){

        window.location="administrador.html";

    },1500);

}

//====================================================
// PANEL ADMINISTRATIVO
//====================================================

function actualizarDashboard(){

    let totalProductos = document.getElementById("totalProductos");

    let totalUsuarios = document.getElementById("totalUsuarios");

    let totalPedidos = document.getElementById("totalPedidos");

    if(totalProductos){

        totalProductos.innerHTML = carrito.length;

    }

    if(totalUsuarios){

        totalUsuarios.innerHTML = usuarios.length;

    }

    if(totalPedidos){

        totalPedidos.innerHTML = Math.floor(Math.random()*20)+1;

    }

}



//====================================================
// REPORTES
//====================================================

function generarReporte(){

    console.log("========== REPORTE ==========");

    console.log("Usuarios registrados:");

    console.table(usuarios);

    console.log("Carrito:");

    console.table(carrito);

}



//====================================================
// INVENTARIO
//====================================================

function consultarInventario(){

    console.log("Consulta de inventario realizada.");

}



//====================================================
// PROMOCIONES
//====================================================

function mostrarPromocion(){

    alert(

        "🎉 Promoción disponible:\n\n"

        +"15% de descuento en Whisky Old Parr."

    );

}



//====================================================
// SISTEMA LISTO
//====================================================

window.onload=function(){

    mostrarCarrito();

    actualizarDashboard();

}