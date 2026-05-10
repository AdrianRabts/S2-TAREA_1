const formulario = document.getElementById('formulario-registro');
const btnMostrarInfo = document.getElementById('btn-mostrar-info');
const panelInfo = document.getElementById('panel-info');
const mensajeExito = document.getElementById('mensaje-exito');

btnMostrarInfo.addEventListener('click', function () {
    const estaOculto = panelInfo.classList.contains('oculto');
    panelInfo.classList.toggle('oculto');
    btnMostrarInfo.textContent = estaOculto ? 'Ocultar información' : 'Ver más información';
});

function limpiarError(idCampo, idError) {
    const campo = document.getElementById(idCampo);
    const error = document.getElementById(idError);
    if (campo) campo.classList.remove('invalido');
    if (error) error.textContent = '';
}

function mostrarError(idCampo, idError, mensaje) {
    const campo = document.getElementById(idCampo);
    const error = document.getElementById(idError);
    if (campo) campo.classList.add('invalido');
    if (error) error.textContent = mensaje;
}

function validarNombre() {
    const valor = document.getElementById('nombre').value.trim();
    if (valor === '') {
        mostrarError('nombre', 'error-nombre', 'El nombre completo es obligatorio.');
        return false;
    }
    if (valor.length < 3) {
        mostrarError('nombre', 'error-nombre', 'El nombre debe tener al menos 3 caracteres.');
        return false;
    }
    limpiarError('nombre', 'error-nombre');
    return true;
}

function validarEdad() {
    const valor = Number.parseInt(document.getElementById('edad').value, 10);
    if (Number.isNaN(valor) || document.getElementById('edad').value.trim() === '') {
        mostrarError('edad', 'error-edad', 'La edad es obligatoria.');
        return false;
    }
    if (valor < 17 || valor > 80) {
        mostrarError('edad', 'error-edad', 'La edad debe estar entre 17 y 80 años.');
        return false;
    }
    limpiarError('edad', 'error-edad');
    return true;
}

function validarEmail() {
    const valor = document.getElementById('email').value.trim();
    const patron = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (valor === '') {
        mostrarError('email', 'error-email', 'El correo electrónico es obligatorio.');
        return false;
    }
    if (!patron.test(valor)) {
        mostrarError('email', 'error-email', 'Ingresa un correo electrónico válido.');
        return false;
    }
    limpiarError('email', 'error-email');
    return true;
}

function validarContrasena() {
    const valor = document.getElementById('contrasena').value;
    if (valor === '') {
        mostrarError('contrasena', 'error-contrasena', 'La contraseña es obligatoria.');
        return false;
    }
    if (valor.length < 8) {
        mostrarError('contrasena', 'error-contrasena', 'La contraseña debe tener al menos 8 caracteres.');
        return false;
    }
    limpiarError('contrasena', 'error-contrasena');
    return true;
}

function validarCarrera() {
    const valor = document.getElementById('carrera').value;
    if (valor === '') {
        mostrarError('carrera', 'error-carrera', 'Debes seleccionar una carrera.');
        return false;
    }
    limpiarError('carrera', 'error-carrera');
    return true;
}

function validarModalidad() {
    const seleccionado = document.querySelector('input[name="modalidad"]:checked');
    const error = document.getElementById('error-modalidad');
    if (!seleccionado) {
        error.textContent = 'Debes seleccionar una modalidad de estudio.';
        return false;
    }
    error.textContent = '';
    return true;
}

function validarTerminos() {
    const checkbox = document.getElementById('terminos');
    const error = document.getElementById('error-terminos');
    if (!checkbox.checked) {
        error.textContent = 'Debes aceptar los términos y condiciones.';
        return false;
    }
    error.textContent = '';
    return true;
}

document.getElementById('nombre').addEventListener('blur', validarNombre);
document.getElementById('edad').addEventListener('blur', validarEdad);
document.getElementById('email').addEventListener('blur', validarEmail);
document.getElementById('contrasena').addEventListener('blur', validarContrasena);
document.getElementById('carrera').addEventListener('change', validarCarrera);
document.getElementById('terminos').addEventListener('change', validarTerminos);

formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();

    const nombre = validarNombre();
    const edad = validarEdad();
    const email = validarEmail();
    const contrasena = validarContrasena();
    const carrera = validarCarrera();
    const modalidad = validarModalidad();
    const terminos = validarTerminos();

    if (nombre && edad && email && contrasena && carrera && modalidad && terminos) {
        mensajeExito.classList.remove('oculto');
        formulario.reset();
        mensajeExito.scrollIntoView({ behavior: 'smooth', block: 'center' });

        setTimeout(function () {
            mensajeExito.classList.add('oculto');
        }, 6000);
    }
});

formulario.addEventListener('reset', function () {
    const errores = formulario.querySelectorAll('.error');
    errores.forEach(function (span) {
        span.textContent = '';
    });
    const camposInvalidos = formulario.querySelectorAll('.invalido');
    camposInvalidos.forEach(function (campo) {
        campo.classList.remove('invalido');
    });
    mensajeExito.classList.add('oculto');
});
