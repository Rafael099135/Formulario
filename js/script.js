
const formulario = document.getElementById("formulario");

const email = document.getElementById("email");
const telefone = document.getElementById("telefone");
const cpf = document.getElementById("cpf");
const data = document.getElementById("dataNascimento");
const termos = document.getElementById("termos");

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
        Number(numero.substring(0, 2)) > 99
    ) {
        return false;
    }

    return true;
}

// Validar CPF
function validarCPF() {
    const numero = cpf.value.replace(/\D/g, "");

    if (numero.length !== 11) {
        return false;
    }

    if (/^(\d)\1{10}$/.test(numero)) {
        return false;
    }

    let soma = 0;

    for (let i = 0; i < 9; i++) {
        soma += Number(numero[i]) * (10 - i);
    }

    let resto = (soma * 10) % 11;

    if (resto === 10) {
        resto = 0;
    }

    if (resto !== Number(numero[9])) {
        return false;
    }

    soma = 0;

    for (let i = 0; i < 10; i++) {
        soma += Number(numero[i]) * (11 - i);
    }

    resto = (soma * 10) % 11;

    if (resto === 10) {
        resto = 0;
    }

    if (resto !== Number(numero[10])) {
        return false;
    }

    return true;
}

// Validar data de nascimento
function validarData() {
    const valor = data.value;
   
    if (!valor) {
        return false;
    }

    const dataNascimento = new Date(valor + "T00:00:00");
    const hoje = new Date();

    if (isNaN(dataNascimento.getTime())) {
        return false;
    }

    if (dataNascimento > hoje) {
        return false;
    }

    return true;
}


// Conferir os campos ao enviar
formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const emailValido = validarEmail();
    const telefoneValido = validarTelefone();
    const cpfValido = validarCPF();
    const dataValida = validarData();
    const termosValido = termos.checked;
    // E-mail
    if (emailValido) {
        mostrarSucesso(email);
    } else {
        mostrarErro(email, "Insira um e-mail válido.");
    }

    // Telefone
    if (telefoneValido) {
        mostrarSucesso(telefone);
    } else {
        mostrarErro(telefone, "Insira um número de telefone válido.");
    }

    // CPF
    if (cpfValido) {
        mostrarSucesso(cpf);
    } else {
        mostrarErro(cpf, "Insira um CPF válido.");
    }

    // Data de nascimento
    if (dataValida) {
        mostrarSucesso(data);
    } else {
        mostrarErro(data, "Insira uma data válida.");
    }
    // Termos e condições
if (!termosValido) {
    alert("Você precisa aceitar os termos e condições.");
}
    // Resultado final
    if (emailValido && telefoneValido && cpfValido && dataValida && termosValido) {
        alert("Todos os campos foram validados com sucesso!");
    }
});

