# Desafio 2 | Formulário de Inscrição

![Status](https://img.shields.io/badge/Status-Testado-success)
![Responsividade](https://img.shields.io/badge/Responsividade-Aprovada-brightgreen)
![Testes responsivos](https://img.shields.io/badge/Testes%20responsivos-15%2F15-brightgreen)
![Testes automatizados](https://img.shields.io/badge/Testes%20automatizados-44%2F44-brightgreen)
![Testes manuais](https://img.shields.io/badge/Testes%20manuais-Aprovados-brightgreen)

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

O desenvolvimento utiliza tecnologias nativas da web, sem a necessidade de frameworks ou bibliotecas externas para a estrutura, estilização e validação do formulário.

## Desenvolvimento da interface

A implementação da interface foi organizada em três etapas principais.

### Estruturação

Construção da página utilizando HTML semântico, com identificação individual dos campos, associação entre rótulos e entradas e organização dos elementos do formulário.

A estrutura contempla áreas destinadas à apresentação das mensagens de validação.

### Estilização

Desenvolvimento da identidade visual com base no protótipo do Figma, utilizando:

- Variáveis CSS para centralização das cores.
- Fonte Poppins.
- Flexbox para organização dos elementos.
- Dimensionamento dos campos e botões.
- Controle dos espaçamentos internos e externos.
- Estados visuais de foco, erro e sucesso.
- Ilustração e logotipos institucionais.
- Painel lateral com posicionamento sticky em computadores.

### Adaptação da interface

Implementação de Media Queries para permitir a utilização do formulário em diferentes dispositivos.

Em telas maiores, a interface é dividida em duas áreas: formulário e painel de ilustração.

Em telas menores, os elementos são reorganizados verticalmente para aproveitar a largura disponível, mantendo a legibilidade e a facilidade de preenchimento.

## Organização dos arquivos

```text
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
```

### Finalidade dos arquivos

- `index.html`: estrutura principal da aplicação.
- `css/style.css`: apresentação visual, responsividade e estados de validação.
- `js/script.js`: máscaras, validações e interações do formulário.
- `teste-validacao.html`: página auxiliar para execução de testes automatizados.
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

O botão Fazer inscrição aciona o evento de envio do formulário, permitindo que o JavaScript execute as verificações necessárias.

A interface possui áreas específicas para apresentar mensagens de erro relacionadas aos campos de preenchimento.

O formulário funciona como uma aplicação front-end demonstrativa. Os dados informados não são enviados para um servidor nem armazenados em banco de dados.

## Regras de validação

O desafio estabelece quatro validações principais.

### E-mail

A validação verifica a estrutura do endereço eletrônico informado pelo participante.

São considerados os seguintes critérios:

- Presença do caractere `@`.
- Existência de conteúdo antes e depois do `@`.
- Presença de domínio com extensão.
- Ausência de espaços internos.

Formato esperado:

```text
exemplo@email.com
```

Mensagem de erro:

```text
Insira um e-mail válido.
```

A validação verifica a estrutura do endereço, mas não confirma a existência da conta de e-mail.

### Telefone

A validação verifica a quantidade de dígitos e a estrutura básica do número telefônico.

São considerados os seguintes critérios:

- Telefone fixo com 10 dígitos.
- Telefone celular com 11 dígitos.
- DDD compreendido entre 11 e 99.
- Celulares iniciados pelo número 9 após o DDD.

Formatos esperados:

```text
(00) 00000-0000
(00) 0000-0000
```

Mensagem de erro:

```text
Insira um número de telefone válido.
```

A verificação do DDD utiliza um intervalo numérico simplificado, sem consulta a uma lista oficial de códigos existentes.

### CPF

A validação do CPF contempla:

- Verificação da quantidade de dígitos.
- Rejeição de sequências de números iguais.
- Cálculo do primeiro dígito verificador.
- Cálculo do segundo dígito verificador.
- Comparação dos dígitos calculados com os informados.

Formato esperado:

```text
000.000.000-00
```

Mensagem de erro:

```text
Insira um CPF válido.
```

A validação verifica a consistência matemática do CPF, sem consultar sua situação cadastral.

### Data de nascimento

A validação da data de nascimento contempla:

- Verificação do formato DD/MM/AAAA.
- Verificação dos limites de dia e mês.
- Verificação da existência da data.
- Identificação de anos bissextos.
- Rejeição de datas futuras.
- Rejeição de datas incompletas.

Formato esperado:

```text
DD/MM/AAAA
```

Mensagem de erro:

```text
Insira uma data válida.
```

### Termos e condições

O formulário verifica se o participante marcou a opção de aceitação dos termos e condições.

Caso a opção não esteja marcada, é apresentada a seguinte mensagem:

```text
Você precisa aceitar os termos e condições.
```

### Resultado da validação

Quando as quatro validações principais são aprovadas e os termos são aceitos, o sistema apresenta a mensagem:

```text
Todos os campos foram validados com sucesso!
```

## Máscaras automáticas de preenchimento

Foram implementadas funções JavaScript para facilitar o preenchimento dos campos numéricos.

As máscaras são aplicadas durante a digitação por meio do evento `input`.

O participante pode informar apenas os números, enquanto o JavaScript realiza a formatação dos valores.

| Campo | Entrada de exemplo | Formatação automática |
|---|---|---|
| Data de nascimento | 15082000 | 15/08/2000 |
| CPF | 52998224725 | 529.982.247-25 |
| Telefone celular | 98912345678 | (98) 91234-5678 |
| Telefone fixo | 9832345678 | (98) 3234-5678 |

### Limites de preenchimento

| Campo | Identificador | Limite de caracteres | Quantidade de dígitos |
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

As funções JavaScript realizam a remoção de caracteres não numéricos, a limitação da quantidade de dígitos e a inserção dos símbolos de formatação.

### Funções das máscaras

| Função | Finalidade |
|---|---|
| `mascaraData()` | Formatar a data de nascimento |
| `mascaraCPF()` | Formatar o CPF |
| `mascaraTelefone()` | Formatar números de telefone fixo e celular |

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

Também foram definidos estilos para os estados de foco dos campos, dos botões e do checkbox.

O atributo `aria-invalid` é atualizado pelo JavaScript para indicar o estado de validação do campo.

### Funções de controle visual

| Função | Finalidade |
|---|---|
| `mostrarErro()` | Aplicar o estado de erro e apresentar uma mensagem |
| `mostrarSucesso()` | Aplicar o estado de sucesso e remover a mensagem de erro |
| `limparValidacao()` | Restaurar o estado visual inicial do campo |

### Atualização dinâmica das mensagens

Após a primeira validação de um campo, seu estado é atualizado durante a digitação.

Quando o participante corrige um valor inválido, o JavaScript executa novamente a respectiva validação.

Caso o valor seja considerado válido, a mensagem de erro é removida e a borda do campo passa a apresentar a cor verde.

Essa funcionalidade permite que o participante receba um retorno visual sem precisar enviar novamente o formulário.

## Interações do formulário

### Botão Fazer inscrição

O botão Fazer inscrição executa as funções de validação dos campos.

Caso existam informações inválidas, são apresentadas as mensagens correspondentes.

Quando as quatro validações obrigatórias são aprovadas e os termos são aceitos, o sistema apresenta uma mensagem de sucesso.

### Botão Cancelar

O botão Cancelar restaura o formulário ao estado inicial.

Sua implementação contempla:

- Limpeza dos campos de preenchimento.
- Restauração da opção inicial do campo Sexo.
- Desmarcação dos termos e condições.
- Remoção das mensagens de erro.
- Remoção das bordas de erro e sucesso.
- Remoção dos atributos dinâmicos de validação.

### Eventos JavaScript

| Evento | Aplicação |
|---|---|
| `input` | Aplicação das máscaras e atualização das validações |
| `submit` | Verificação dos campos e dos termos |
| `click` | Execução da ação do botão Cancelar |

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

### Resultado geral de responsividade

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

## Testes funcionais e de integração

Durante a integração inicial entre HTML, CSS e JavaScript, foram realizados testes manuais para verificar o comportamento das validações e dos estados visuais.

### Resultados da avaliação inicial

| Funcionalidade | Resultado inicial |
|---|---|
| Validação de e-mail | Aprovada nos casos testados |
| Validação de CPF | Aprovada nos casos testados |
| Validação de telefone | Aprovada nos casos testados |
| Validação de data de nascimento | Incompatibilidade de formato identificada |
| Exibição das mensagens de erro | Aprovada |
| Aplicação das bordas vermelhas | Aprovada |
| Aplicação das bordas verdes | Aprovada |
| Remoção dos erros após correção e novo envio | Aprovada |
| Máscaras automáticas | Ausentes na versão inicial |

### Correções realizadas durante a integração

Após a identificação dos problemas, foram realizadas alterações no JavaScript e ajustes complementares de acessibilidade na interface.

As alterações contemplaram:

- Adaptação da validação da data para DD/MM/AAAA.
- Verificação de datas inexistentes.
- Verificação de anos bissextos.
- Rejeição de datas futuras.
- Implementação das máscaras automáticas.
- Remoção de caracteres não numéricos.
- Limitação da quantidade de dígitos.
- Atualização dinâmica das mensagens de erro.
- Implementação do botão Cancelar.
- Atualização do atributo `aria-invalid`.
- Melhoria da indicação de foco do checkbox.

As funcionalidades foram submetidas a testes automatizados e a testes manuais na interface principal.

## Testes automatizados

Foi desenvolvida uma página auxiliar denominada `teste-validacao.html`, destinada à execução de testes automatizados.

A página utiliza diretamente o arquivo `js/script.js` do projeto, permitindo verificar as funções implementadas sem duplicar a lógica de validação.

### Distribuição e resultados dos testes

| Categoria | Executados | Aprovados | Reprovados |
|---|---:|---:|---:|
| Validação de e-mail | 4 | 4 | 0 |
| Validação de CPF | 5 | 5 | 0 |
| Validação de telefone | 6 | 6 | 0 |
| Validação de data de nascimento | 9 | 9 | 0 |
| Máscaras automáticas | 10 | 10 | 0 |
| Integração e interações | 10 | 10 | 0 |
| **Total** | **44** | **44** | **0** |

### Exemplos de casos de teste

| Funcionalidade | Entrada | Resultado |
|---|---|---|
| E-mail válido | teste@exemplo.com | Aceito |
| E-mail inválido | testeexemplo.com | Rejeitado |
| CPF válido | 529.982.247-25 | Aceito |
| CPF inválido | 529.982.247-26 | Rejeitado |
| CPF repetido | 111.111.111-11 | Rejeitado |
| Celular válido | (98) 91234-5678 | Aceito |
| Telefone fixo válido | (98) 3234-5678 | Aceito |
| Telefone incompleto | 989123 | Rejeitado |
| Data válida | 15/08/2000 | Aceita |
| Data inexistente | 31/02/2000 | Rejeitada |
| Ano bissexto | 29/02/2000 | Aceito |
| Ano não bissexto | 29/02/2001 | Rejeitado |
| Data futura | Data posterior à atual | Rejeitada |
| Máscara da data | 15082000 | 15/08/2000 |
| Máscara do CPF | 52998224725 | 529.982.247-25 |
| Máscara do telefone | 98912345678 | (98) 91234-5678 |
| Botão Cancelar | Clique no botão | Formulário restaurado |

### Execução dos testes

Para executar os testes automatizados, abra o arquivo:

```text
teste-validacao.html
```

No Windows, também é possível utilizar o comando:

```cmd
start teste-validacao.html
```

Após abrir a página no navegador, clique no botão **Executar testes**.

A página apresenta:

- Número de identificação do teste.
- Descrição do teste.
- Valor utilizado como entrada.
- Resultado esperado.
- Resultado obtido.
- Status de aprovação ou reprovação.
- Quantidade total de testes.
- Quantidade de testes aprovados.
- Quantidade de testes reprovados.
- Percentual de aproveitamento.

### Resultado dos testes automatizados

![Testes](https://img.shields.io/badge/Testes-44%2F44-brightgreen)
![Aprovacao](https://img.shields.io/badge/Aprovacao-100%25-brightgreen)
![Falhas](https://img.shields.io/badge/Falhas-0-brightgreen)

| Indicador | Resultado |
|---|---|
| Data da execução | 06/12/2026 |
| Testes implementados | 44 |
| Testes executados | 44 |
| Testes aprovados | 44 |
| Testes reprovados | 0 |
| Taxa de aprovação | 100% |

Todos os testes automatizados foram executados com sucesso, apresentando os resultados esperados.

## Testes manuais

Após a execução dos testes automatizados, o formulário principal foi submetido a uma avaliação manual no navegador.

A avaliação contemplou o preenchimento dos campos, a aplicação das máscaras, as mensagens de validação, os botões, a aceitação dos termos e o comportamento visual da interface.

### Checklist dos testes manuais

- [x] Aplicação automática das máscaras.
- [x] Limitação da quantidade de dígitos.
- [x] Remoção de letras dos campos numéricos.
- [x] Aceitação de dados válidos.
- [x] Rejeição de dados inválidos.
- [x] Atualização dinâmica das mensagens de erro.
- [x] Aplicação dos estados visuais de sucesso.
- [x] Aplicação dos estados visuais de erro.
- [x] Funcionamento do botão Cancelar.
- [x] Verificação da aceitação dos termos.
- [x] Apresentação da mensagem de sucesso.
- [x] Navegação por teclado.
- [x] Verificação do console.
- [x] Preservação do layout.

Os testes manuais foram considerados satisfatórios durante a avaliação final realizada em 06/12/2026.

## Resultado consolidado dos testes

| Categoria | Resultado |
|---|---|
| Testes de responsividade | 15/15 |
| Testes automatizados | 44/44 |
| Testes manuais | Aprovados |
| Total de casos responsivos e automatizados | 59 |
| Total de casos aprovados | 59 |
| Falhas nesses casos | 0 |
| Taxa de aprovação | 100% |

Os resultados demonstram que as funcionalidades avaliadas apresentaram o comportamento esperado nos casos de teste executados.

## Acessibilidade

Durante o desenvolvimento foram utilizados recursos que auxiliam a navegação e a identificação dos elementos:

- Associação entre campos e rótulos por meio dos atributos `for` e `id`.
- Descrições alternativas nas imagens utilizando `alt`.
- Utilização de elementos semânticos do HTML.
- Indicação visual de foco nos campos e botões.
- Indicação visual de foco no checkbox.
- Suporte à navegação por teclado.
- Associação das mensagens de erro por meio de `aria-describedby`.
- Utilização de `aria-live` para comunicação das mensagens.
- Utilização de `aria-invalid` para indicar campos inválidos.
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

### 3. Acessar a branch de desenvolvimento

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

### 5. Executar os testes automatizados

No Windows:

```cmd
start teste-validacao.html
```

Clique em **Executar testes** para visualizar os resultados.

Não é necessária a instalação de bibliotecas ou dependências adicionais.

A fonte Poppins é carregada pelo Google Fonts. Caso a conexão com a internet esteja indisponível, o navegador utilizará uma fonte alternativa definida no CSS.

## Fluxo de desenvolvimento

O projeto utiliza branches para organizar as contribuições individuais e facilitar a integração.

```text
main
  ├── feature/layout
  └── feature/validacao
```

A branch `feature/layout` concentra as alterações relacionadas à interface, incluindo HTML, CSS, recursos visuais e responsividade, além dos ajustes realizados durante a integração final.

A branch `feature/validacao` foi criada para organizar o desenvolvimento das funcionalidades de validação.

A branch `main` é destinada à integração das contribuições e à consolidação da versão principal do projeto.

### Versionamento

Os commits são registrados utilizando mensagens descritivas para facilitar a identificação das alterações realizadas.

Os principais prefixos utilizados são:

- `feat`: implementação de funcionalidades.
- `fix`: correção de problemas.
- `docs`: criação ou atualização da documentação.
- `test`: implementação ou atualização de testes.
- `chore`: configuração e manutenção do projeto.

As alterações são revisadas antes da integração final.

## Equipe

### Rafael Igor Moreira Sousa

GitHub: [Rafael099135](https://github.com/Rafael099135)

**Responsável pelo desenvolvimento da interface e pelos ajustes de integração final.**

Principais contribuições:

- Desenvolvimento da estrutura HTML.
- Estilização CSS.
- Aplicação dos parâmetros do Figma.
- Organização das imagens e dos logotipos.
- Implementação da responsividade.
- Configuração dos estados visuais de validação.
- Implementação dos recursos de acessibilidade.
- Preparação dos campos para máscaras automáticas.
- Realização dos testes de responsividade.
- Integração entre HTML, CSS e JavaScript.
- Identificação de problemas durante os testes.
- Implementação das máscaras automáticas.
- Correção da validação da data de nascimento.
- Complementação da validação de telefone.
- Implementação da atualização dinâmica das mensagens.
- Implementação do funcionamento do botão Cancelar.
- Desenvolvimento da página de testes automatizados.
- Execução dos testes finais.
- Elaboração e atualização da documentação técnica.

### Tadeu

GitHub: [tadeubrt-Azv](https://github.com/tadeubrt-Azv)

**Responsável pelo desenvolvimento inicial das funcionalidades em JavaScript.**

Principais contribuições:

- Implementação inicial da validação de e-mail.
- Implementação inicial da validação de telefone.
- Implementação do cálculo dos dígitos verificadores do CPF.
- Implementação inicial da validação da data de nascimento.
- Desenvolvimento das funções de apresentação de erros.
- Desenvolvimento das funções de apresentação dos estados de sucesso.
- Implementação da verificação dos termos e condições.
- Implementação do evento de envio do formulário.
- Integração inicial das funcionalidades JavaScript.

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

- [x] Desenvolvimento da validação de e-mail.
- [x] Desenvolvimento da validação de telefone.
- [x] Desenvolvimento da validação de CPF.
- [x] Desenvolvimento da validação da data de nascimento.
- [x] Adaptação da validação da data para DD/MM/AAAA.
- [x] Verificação de datas inexistentes e futuras.
- [x] Implementação das máscaras automáticas.
- [x] Limitação da quantidade de dígitos.
- [x] Remoção de caracteres não numéricos.
- [x] Implementação da atualização dinâmica dos erros.
- [x] Implementação do botão Cancelar.
- [x] Implementação da verificação dos termos.
- [x] Integração dos estados visuais com o JavaScript.

### Testes e documentação

- [x] Testes de responsividade.
- [x] Aprovação das 15 resoluções avaliadas.
- [x] Documentação dos resultados de responsividade.
- [x] Testes funcionais iniciais.
- [x] Identificação dos problemas de integração.
- [x] Correção dos problemas identificados.
- [x] Implementação da página de testes automatizados.
- [x] Execução dos 44 testes automatizados.
- [x] Aprovação dos 44 testes automatizados.
- [x] Execução dos testes manuais.
- [x] Revisão final das funcionalidades.
- [x] Registro dos resultados finais.
- [x] Elaboração da documentação técnica.
- [ ] Integração final na branch principal.
- [ ] Entrega do desafio.

## Limitações da aplicação

O projeto possui finalidade educacional e contempla as funcionalidades front-end previstas para o desafio.

- Não possui integração com servidor ou banco de dados.
- Não verifica a existência de endereços de e-mail.
- Não consulta a situação cadastral do CPF.
- Não verifica a existência ou titularidade dos números telefônicos.
- A validação do DDD utiliza um intervalo numérico simplificado.
- Nome completo e sexo não possuem regras específicas de validação no JavaScript.
- Os testes verificam os casos implementados, não representando uma certificação de acessibilidade ou uma auditoria completa de segurança.

## Materiais de apoio

- Protótipo do Figma disponibilizado pelo Programa Trilhas.
- [MDN Web Docs — HTML, CSS e JavaScript](https://developer.mozilla.org/pt-BR/)
- [Documentação do Git](https://git-scm.com/doc)
- [Documentação do GitHub](https://docs.github.com/pt)
- [Google Fonts — Poppins](https://fonts.google.com/specimen/Poppins)
- [Visual Studio Code](https://code.visualstudio.com/)

## Considerações finais

O desenvolvimento do projeto possibilitou a aplicação de conhecimentos relacionados à estruturação de páginas web, estilização de interfaces, responsividade, acessibilidade, validação de formulários, testes automatizados e versionamento de código.

A interface foi implementada com base nos parâmetros do protótipo disponibilizado, apresentando resultados satisfatórios nas 15 resoluções avaliadas.

A integração entre HTML, CSS e JavaScript possibilitou a implementação de mecanismos de validação, máscaras automáticas e interações destinadas a melhorar a experiência de preenchimento do formulário.

Os 44 testes automatizados apresentaram uma taxa de aprovação de 100%, complementada pela avaliação manual das funcionalidades na interface principal.

O desenvolvimento colaborativo contribuiu para a divisão das responsabilidades, a integração das funcionalidades e a utilização de práticas de versionamento de código.

Com a conclusão das funcionalidades e dos testes, o projeto encontra-se preparado para a integração final no repositório e a submissão do desafio.

---

Desenvolvido como atividade prática do Programa Trilhas — Desafio 2 | 2026.