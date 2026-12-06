const formulario = document.getElementById("formulario");

const email = document.getElementById("email");
const telefone = document.getElementById("telefone");
const cpf = document.getElementById("cpf");
const data = document.getElementById("dataNascimento");
const termos = document.getElementById("termos");
const btnCancelar = document.getElementById("btnCancelar");

// Mostrar mensagens de erro
function mostrarErro(campo, mensagem) {
    campo.classList.add("invalido");
    campo.classList.remove("valido");

    campo.setAttribute("aria-invalid", "true");

    document.getElementById(
        "erro-" + campo.id
    ).textContent = mensagem;
}

// Mostrar campo correto
function mostrarSucesso(campo) {
    campo.classList.remove("invalido");
    campo.classList.add("valido");

    campo.setAttribute("aria-invalid", "false");

    document.getElementById(
        "erro-" + campo.id
    ).textContent = "";
}

// Limpar estado de validação
function limparValidacao(campo) {
    campo.classList.remove("invalido");
    campo.classList.remove("valido");

    campo.removeAttribute("aria-invalid");

    document.getElementById(
        "erro-" + campo.id
    ).textContent = "";
}

// Máscara da data de nascimento
function mascaraData(valor) {

    valor = valor.replace(/\D/g, "");
    valor = valor.slice(0, 8);

    valor = valor.replace(
        /^(\d{2})(\d)/,
        "$1/$2"
    );

    valor = valor.replace(
        /^(\d{2}\/\d{2})(\d)/,
        "$1/$2"
    );

    return valor;
}

// Máscara do CPF
function mascaraCPF(valor) {

    valor = valor.replace(/\D/g, "");
    valor = valor.slice(0, 11);

    valor = valor.replace(
        /^(\d{3})(\d)/,
        "$1.$2"
    );

    valor = valor.replace(
        /^(\d{3}\.\d{3})(\d)/,
        "$1.$2"
    );

    valor = valor.replace(
        /^(\d{3}\.\d{3}\.\d{3})(\d)/,
        "$1-$2"
    );

    return valor;
}

// Máscara do telefone
function mascaraTelefone(valor) {

    valor = valor.replace(/\D/g, "");
    valor = valor.slice(0, 11);

    if (valor.length <= 10) {

        valor = valor.replace(
            /^(\d{2})(\d)/,
            "($1) $2"
        );

        valor = valor.replace(
            /(\d{4})(\d)/,
            "$1-$2"
        );

    } else {

        valor = valor.replace(
            /^(\d{2})(\d)/,
            "($1) $2"
        );

        valor = valor.replace(
            /(\d{5})(\d)/,
            "$1-$2"
        );
    }

    return valor;
}

// Aplicar máscara da data durante a digitação
data.addEventListener("input", function () {

    this.value = mascaraData(this.value);

});

// Aplicar máscara do CPF durante a digitação
cpf.addEventListener("input", function () {

    this.value = mascaraCPF(this.value);

});

// Aplicar máscara do telefone durante a digitação
telefone.addEventListener("input", function () {

    this.value = mascaraTelefone(this.value);

});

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

    // Verificar a quantidade de dígitos
    if (numero.length !== 10 && numero.length !== 11) {
        return false;
    }

    // Verificar o intervalo do DDD
    const ddd = Number(numero.substring(0, 2));

    if (ddd < 11 || ddd > 99) {
        return false;
    }

    // Celulares devem começar com o número 9
    if (numero.length === 11 && numero[2] !== "9") {
        return false;
    }

    return true;
}

// Validar CPF
function validarCPF() {

    const numero = cpf.value.replace(/\D/g, "");

    // Verificar a quantidade de dígitos
    if (numero.length !== 11) {
        return false;
    }

    // Impedir sequências de números iguais
    if (/^(\d)\1{10}$/.test(numero)) {
        return false;
    }

    let soma = 0;

    // Calcular o primeiro dígito verificador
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

    // Calcular o segundo dígito verificador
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

    const valor = data.value.trim();

    // Verificar o formato DD/MM/AAAA
    if (!/^\d{2}\/\d{2}\/\d{4}$/.test(valor)) {
        return false;
    }

    const [dia, mes, ano] = valor.split("/").map(Number);

    // Verificar os limites iniciais
    if (
        dia < 1 ||
        dia > 31 ||
        mes < 1 ||
        mes > 12 ||
        ano < 1
    ) {
        return false;
    }

    // Verificar se a data existe
    const dataNascimento = new Date(0);

    dataNascimento.setFullYear(ano, mes - 1, dia);
    dataNascimento.setHours(0, 0, 0, 0);

    if (
        dataNascimento.getDate() !== dia ||
        dataNascimento.getMonth() !== mes - 1 ||
        dataNascimento.getFullYear() !== ano
    ) {
        return false;
    }

    // Obter a data atual
    const hoje = new Date();

    hoje.setHours(0, 0, 0, 0);

    // Impedir datas futuras
    if (dataNascimento > hoje) {
        return false;
    }

    return true;
}

// Configuração dos campos de validação
const camposValidacao = [

    {
        campo: email,
        validar: validarEmail,
        mensagem: "Insira um e-mail válido."
    },

    {
        campo: telefone,
        validar: validarTelefone,
        mensagem: "Insira um número de telefone válido."
    },

    {
        campo: cpf,
        validar: validarCPF,
        mensagem: "Insira um CPF válido."
    },

    {
        campo: data,
        validar: validarData,
        mensagem: "Insira uma data válida."
    }

];

// Atualizar mensagens após a correção dos campos
camposValidacao.forEach(function (item) {

    item.campo.addEventListener("input", function () {

        const jaValidado =
            this.classList.contains("invalido") ||
            this.classList.contains("valido");

        if (jaValidado) {

            if (item.validar()) {
                mostrarSucesso(this);
            } else {
                mostrarErro(this, item.mensagem);
            }

        }

    });

});

// Funcionamento do botão Cancelar
btnCancelar.addEventListener("click", function () {

    // Limpar todos os campos do formulário
    formulario.reset();

    // Remover mensagens e estados de validação
    camposValidacao.forEach(function (item) {

        limparValidacao(item.campo);

    });

});

// Conferir os campos ao enviar
formulario.addEventListener("submit", function (event) {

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
        mostrarErro(
            telefone,
            "Insira um número de telefone válido."
        );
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

        alert(
            "Você precisa aceitar os termos e condições."
        );

    }

    // Resultado final
    if (
        emailValido &&
        telefoneValido &&
        cpfValido &&
        dataValida &&
        termosValido
    ) {

        alert(
            "Todos os campos foram validados com sucesso!"
        );

    }

});