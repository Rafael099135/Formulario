
const formulario = document.getElementById("formulario");

const email = document.getElementById("email");
const telefone = document.getElementById("telefone");

// Mostrar mensagens de erro
function mostrarErro(campo, mensagem) {
    campo.classList.add("invalido");
    campo.classList.remove("valido");

    document.getElementById("erro-" + campo.id).textContent = mensagem;
}

// Mostrar campo correto
function mostrarSucesso(campo) {
    campo.classList.remove("invalido");
    campo.classList.add("valido");

    document.getElementById("erro-" + campo.id).textContent = "";
}

// Validar e-mail
function validarEmail() {
    const formato = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formato.test(email.value.trim())) {
        return false;
    }

    
    return true;
}

// Validar telefone
function validarTelefone() {
    const numero = telefone.value.replace(/\D/g, "");

    if (numero.length !== 10 && numero.length !== 11) {
        return false;
    }

    if (
        Number(numero.substring(0, 2)) < 11 ||
        Number(numero.substring(0, 2)) > 99) {
        return false;
    }

    return true;
}

// Conferir os campos ao enviar
formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const emailValido = validarEmail();
    const telefoneValido = validarTelefone();

    if (emailValido && telefoneValido) {
        alert("E-mail e telefone validados com sucesso!");
    }
});
