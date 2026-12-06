
# Desafio 2 | Formulário de Inscrição

![Status](https://img.shields.io/badge/Status-Em%20desenvolvimento-blue)
![Responsividade](https://img.shields.io/badge/Responsividade-Aprovada-brightgreen)
![Testes](https://img.shields.io/badge/Testes%20responsivos-15%2F15-brightgreen)

Projeto desenvolvido durante o Programa Trilhas, com foco no desenvolvimento front-end, na validação de formulários e na colaboração entre desenvolvedores utilizando Git e GitHub.

## Proposta do desafio

Desenvolver uma página de inscrição a partir de um protótipo disponibilizado no Figma, utilizando HTML, CSS e JavaScript.

Além da reprodução da interface, o projeto busca proporcionar uma experiência de preenchimento adequada, com responsividade, acessibilidade e mecanismos de validação dos dados.

## Tecnologias utilizadas

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)
![Figma](https://img.shields.io/badge/Figma-F24E1E?style=for-the-badge&logo=figma&logoColor=white)

O desenvolvimento utiliza tecnologias nativas da web, sem a necessidade de frameworks ou bibliotecas externas para a estrutura e a estilização da interface.

## Desenvolvimento da interface

A implementação da interface foi organizada em três etapas principais.

### Estruturação

Construção da página utilizando HTML semântico, com identificação individual dos campos, associação entre rótulos e entradas e organização dos elementos do formulário.

A estrutura também contempla áreas destinadas à apresentação das mensagens de validação.

### Estilização

Desenvolvimento da identidade visual com base no protótipo do Figma, utilizando:

- Variáveis CSS para centralização das cores.
- Fonte Poppins.
- Flexbox para organização dos elementos.
- Dimensionamento dos campos e botões.
- Controle dos espaçamentos internos e externos.
- Estados visuais de foco, erro e sucesso.
- Ilustração e logotipos institucionais.
- Painel lateral fixo durante a rolagem em computadores.

### Adaptação da interface

Implementação de Media Queries para permitir a utilização do formulário em diferentes dispositivos.

Em telas maiores, a interface é dividida em duas áreas: formulário e painel de ilustração.

Em telas menores, os elementos são reorganizados verticalmente para aproveitar a largura disponível, mantendo a legibilidade e a facilidade de preenchimento.

## Organização dos arquivos

    Formulario/
    │
    ├── index.html
    ├── teste-validacao.html
    ├── README.md
    │
    ├── css/
    │   └── style.css
    │
    ├── js/
    │   └── script.js
    │
    └── assets/
        ├── fonts/
        └── images/
            ├── ilustracao.png
            └── logos.png

### Finalidade dos arquivos

- `index.html`: estrutura principal da aplicação.
- `css/style.css`: apresentação visual, responsividade e estados de validação.
- `js/script.js`: processamento e validação dos dados.
- `teste-validacao.html`: página auxiliar destinada aos testes de validação.
- `assets/images/`: armazenamento da ilustração e dos logotipos.
- `assets/fonts/`: diretório reservado para fontes locais.
- `README.md`: documentação técnica do projeto.

A organização dos arquivos permite separar a estrutura, a apresentação e o comportamento da aplicação, facilitando a manutenção e o desenvolvimento colaborativo.

## Funcionamento do formulário

A página permite informar os dados pessoais necessários para a inscrição no Programa Trilhas.

Os campos disponíveis são:

- Nome completo.
- Data de nascimento.
- CPF.
- Sexo.
- E-mail.
- Telefone.
- Aceitação dos Termos e Condições e da Política de Privacidade.

O botão de inscrição está configurado para acionar o evento de envio do formulário, permitindo que o JavaScript execute as verificações necessárias.

A interface possui áreas específicas para apresentar mensagens de erro relacionadas aos campos de preenchimento.

## Regras de validação

O desafio estabelece quatro validações principais.

### E-mail

Verificação da estrutura do endereço eletrônico informado pelo participante.

Formato esperado:

    exemplo@email.com

### Telefone

Verificação da quantidade de dígitos e da estrutura do número telefônico.

Formatos esperados:

    (00) 00000-0000
    (00) 0000-0000

### CPF

Verificação da quantidade de dígitos, identificação de sequências repetidas e cálculo dos dígitos verificadores.

Formato esperado:

    000.000.000-00

### Data de nascimento

Verificação do formato informado, da existência da data e da ocorrência de datas futuras.

Formato esperado:

    DD/MM/AAAA

As funções iniciais de validação já foram desenvolvidas pelo integrante responsável pelo JavaScript.

A adaptação da validação da data para o formato DD/MM/AAAA, a integração com as máscaras automáticas e a apresentação dinâmica dos erros ainda precisam ser concluídas e verificadas.

## Preparação dos campos para máscaras

Os campos de data de nascimento, CPF e telefone possuem atributos específicos para facilitar o preenchimento e a integração com o JavaScript.

| Campo | Identificador | Limite de caracteres | Quantidade de dígitos esperada |
|---|---|---:|---:|
| Data de nascimento | dataNascimento | 10 | 8 |
| CPF | cpf | 14 | 11 |
| Telefone | telefone | 15 | 10 ou 11 |

Foram configurados os seguintes recursos no HTML:

- Placeholders para indicar os formatos esperados.
- Atributo `maxlength` para limitar a quantidade de caracteres.
- Atributo `inputmode` para facilitar a digitação em dispositivos móveis.
- Atributo `autocomplete` nos campos compatíveis.
- Associação dos campos às respectivas mensagens de erro.

A inserção automática de barras, pontos, hífens e parênteses será realizada pelas máscaras em JavaScript.

Esses recursos permitirão que o participante informe apenas os números, enquanto o sistema realiza a formatação dos valores.

## Comunicação entre HTML, CSS e JavaScript

A integração utiliza identificadores individuais para localizar os campos e apresentar mensagens específicas de validação.

| Campo | ID do campo | ID da mensagem |
|---|---|---|
| Data de nascimento | dataNascimento | erro-dataNascimento |
| CPF | cpf | erro-cpf |
| E-mail | email | erro-email |
| Telefone | telefone | erro-telefone |

### Estados visuais

Os estados visuais são controlados pelas seguintes classes CSS:

| Classe | Comportamento |
|---|---|
| `.erro` | Apresentação das mensagens de erro em vermelho |
| `.invalido` | Destaque do campo com borda vermelha |
| `.valido` | Destaque do campo com borda verde |

Também foram definidos estilos para os estados de foco dos campos e dos botões.

O CSS está preparado para apresentar esses estados quando as respectivas classes forem aplicadas pelo JavaScript.

Essa organização permite manter as responsabilidades de cada tecnologia separadas e facilita a integração entre os integrantes da equipe.

## Responsividade e testes da interface

A interface foi desenvolvida utilizando Flexbox e Media Queries, permitindo a adaptação do formulário a diferentes dimensões de tela.

### Estratégia de adaptação

- **1200 px:** redução dos espaçamentos para notebooks e monitores menores.
- **900 px:** transição do layout de duas colunas para organização vertical.
- **600 px:** adaptação dos campos, imagens e botões para dispositivos móveis.
- **360 px:** ajustes complementares para telas compactas.

### Comportamento em computadores

O formulário permanece posicionado à esquerda, enquanto o painel de ilustração permanece à direita.

O painel lateral utiliza posicionamento sticky, permitindo que a ilustração e os logotipos permaneçam visíveis durante a rolagem do formulário.

### Comportamento em tablets

O layout passa a utilizar uma organização vertical, posicionando o painel de ilustração acima do formulário.

Os campos são redimensionados de acordo com a largura disponível.

### Comportamento em celulares

Os espaçamentos, títulos, imagens e logotipos são redimensionados.

Os botões passam a ser organizados verticalmente, ocupando a largura disponível para facilitar a interação.

### Validação da interface

Os testes foram realizados por meio das ferramentas de desenvolvimento do navegador, considerando diferentes dimensões de tela e os pontos de transição definidos no CSS.

| Categoria | Resoluções avaliadas (px) | Status |
|---|---|---|
| Desktop | 1920 × 1080 e 1440 × 900 | Aprovado |
| Referência do Figma | 1280 × 832 | Aprovado |
| Notebooks | 1201 × 800, 1200 × 800 e 1024 × 768 | Aprovado |
| Tablets e transição | 901 × 1024, 900 × 1024 e 768 × 1024 | Aprovado |
| Transição para celular | 601 × 844 e 600 × 844 | Aprovado |
| Dispositivos móveis | 430 × 932, 390 × 844, 360 × 800 e 320 × 568 | Aprovado |

### Checklist de verificação

- [x] Adaptação do formulário à largura da tela.
- [x] Ausência de rolagem horizontal.
- [x] Legibilidade dos textos.
- [x] Preservação das proporções das imagens.
- [x] Alinhamento dos campos e dos botões.
- [x] Posicionamento adequado dos logotipos.
- [x] Comportamento do painel lateral.
- [x] Alinhamento do checkbox e dos termos.
- [x] Organização vertical em dispositivos móveis.
- [x] Funcionamento dos pontos de quebra do CSS.

### Resultado geral

![Testes](https://img.shields.io/badge/Testes-15%2F15-brightgreen)
![Aprovacao](https://img.shields.io/badge/Aprovacao-100%25-brightgreen)
![Responsividade](https://img.shields.io/badge/Responsividade-Aprovada-success)

| Indicador | Resultado |
|---|---|
| Data da avaliação | 05/12/2026 |
| Resoluções avaliadas | 15 |
| Resoluções aprovadas | 15 |
| Falhas identificadas | 0 |
| Taxa de aprovação | 100% |

Os resultados demonstram que a interface se adapta adequadamente às resoluções avaliadas, mantendo a organização dos elementos e a facilidade de preenchimento.

A avaliação contempla o comportamento visual e responsivo do formulário.

Os testes funcionais das máscaras, validações e mensagens de erro serão realizados durante a integração final com o JavaScript.

## Acessibilidade

Durante o desenvolvimento foram utilizados recursos que auxiliam a navegação e a identificação dos elementos:

- Associação entre campos e rótulos por meio dos atributos `for` e `id`.
- Descrições alternativas nas imagens utilizando `alt`.
- Utilização de elementos semânticos do HTML.
- Indicação visual de foco nos campos.
- Navegação por teclado.
- Associação das mensagens de erro por meio de `aria-describedby`.
- Utilização de `aria-live` para comunicação das mensagens.
- Configuração de teclados adequados para dispositivos móveis.
- Preenchimento automático nos campos compatíveis.

Esses recursos contribuem para uma experiência de utilização mais organizada e acessível.

## Executando localmente

### Requisitos

- Navegador web.
- Git, caso seja necessário clonar o repositório.
- Editor de código, caso seja necessário modificar os arquivos.

### 1. Clonar o repositório

```bash
git clone https://github.com/Rafael099135/Formulario.git
```

### 2. Acessar o diretório

```bash
cd Formulario
```

### 3. Acessar a branch da interface

Caso as alterações ainda não estejam integradas à branch principal:

```bash
git switch feature/layout
```

### 4. Executar o formulário

No Windows:

```cmd
start index.html
```

Também é possível abrir o arquivo `index.html` diretamente no navegador ou utilizar a extensão Live Server do Visual Studio Code.

Não é necessária a instalação de bibliotecas ou dependências adicionais.

A fonte Poppins é carregada pelo Google Fonts. Caso a conexão com a internet esteja indisponível, o navegador utilizará uma fonte alternativa definida no CSS.

## Fluxo de desenvolvimento

O projeto utiliza branches para organizar as contribuições individuais e facilitar a integração.

    main
      ├── feature/layout
      └── feature/validacao

A branch `feature/layout` concentra as alterações relacionadas à interface, incluindo HTML, CSS, recursos visuais e responsividade.

A branch `feature/validacao` foi criada para organizar o desenvolvimento das funcionalidades de validação.

A branch `main` é destinada à integração das contribuições e à consolidação da versão principal do projeto.

### Versionamento

Os commits são registrados utilizando mensagens descritivas para facilitar a identificação das alterações realizadas.

Os principais prefixos utilizados são:

- `feat`: implementação de funcionalidades.
- `fix`: correção de problemas.
- `docs`: criação ou atualização da documentação.
- `chore`: configuração e manutenção do projeto.

As alterações são revisadas antes da integração final.

## Equipe

### Rafael Igor Moreira Sousa

GitHub: [Rafael099135](https://github.com/Rafael099135)

**Responsável pelo desenvolvimento da interface.**

Principais contribuições:

- Desenvolvimento da estrutura HTML.
- Estilização CSS.
- Aplicação dos parâmetros do Figma.
- Organização das imagens e dos logotipos.
- Implementação da responsividade.
- Configuração dos estados visuais de validação.
- Recursos de acessibilidade.
- Preparação dos campos para máscaras automáticas.
- Realização dos testes de responsividade.
- Elaboração da documentação técnica.

### Tadeu

GitHub: [tadeubrt-Azv](https://github.com/tadeubrt-Azv)

**Responsável pelas funcionalidades em JavaScript.**

Atividades atribuídas:

- Validação de e-mail.
- Validação de telefone.
- Validação de CPF.
- Validação da data de nascimento.
- Máscaras de preenchimento.
- Interações do formulário.
- Controle das mensagens de erro.

### Atividades compartilhadas

- Integração entre HTML, CSS e JavaScript.
- Revisão das funcionalidades.
- Testes funcionais.
- Identificação e correção de problemas.
- Revisão final da documentação.
- Preparação e submissão do desafio.

## Acompanhamento do desenvolvimento

### Interface

- [x] Configuração do repositório.
- [x] Organização dos diretórios.
- [x] Estruturação do formulário.
- [x] Desenvolvimento do CSS.
- [x] Inserção dos recursos visuais.
- [x] Adequação aos parâmetros do Figma.
- [x] Implementação da responsividade.
- [x] Estilização dos estados de validação.
- [x] Preparação dos campos para máscaras.
- [x] Implementação dos recursos de acessibilidade.

### Funcionalidades

- [x] Desenvolvimento inicial da validação de e-mail.
- [x] Desenvolvimento inicial da validação de telefone.
- [x] Desenvolvimento inicial da validação de CPF.
- [x] Desenvolvimento inicial da validação de data de nascimento.
- [ ] Adaptação da validação da data para DD/MM/AAAA.
- [ ] Integração das máscaras automáticas.
- [ ] Verificação das mensagens de erro.
- [ ] Verificação das interações do formulário.

### Testes e documentação

- [x] Testes completos de responsividade.
- [x] Aprovação das 15 resoluções avaliadas.
- [x] Documentação técnica.
- [x] Documentação dos resultados de responsividade.
- [ ] Testes funcionais completos.
- [ ] Testes de integração.
- [ ] Revisão final.
- [ ] Entrega do desafio.

## Materiais de apoio

- Protótipo do Figma disponibilizado pelo Programa Trilhas.
- [MDN Web Docs — HTML, CSS e JavaScript](https://developer.mozilla.org/pt-BR/)
- [Documentação do Git](https://git-scm.com/doc)
- [Documentação do GitHub](https://docs.github.com/pt)
- [Google Fonts — Poppins](https://fonts.google.com/specimen/Poppins)
- [Visual Studio Code](https://code.visualstudio.com/)

## Considerações finais

O desenvolvimento do projeto possibilitou a aplicação de conhecimentos relacionados à estruturação de páginas web, estilização de interfaces, responsividade, acessibilidade, validação de formulários e versionamento de código.

A interface foi implementada com base nos parâmetros do protótipo disponibilizado, apresentando resultados satisfatórios nos testes de responsividade.

A etapa seguinte consiste na integração das funcionalidades JavaScript, na execução dos testes funcionais e na revisão final do formulário.

---

Desenvolvido como atividade prática do Programa Trilhas — Desafio 2 | 2026.
