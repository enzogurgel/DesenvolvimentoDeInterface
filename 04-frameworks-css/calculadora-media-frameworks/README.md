# Calculadora de Médias

## 1. Integrantes

- Enzo Marques Montenegro Gurgel
- Hiram Pessoa Carneiro

## 2. Sobre o projeto

Este projeto consiste no desenvolvimento de uma calculadora de médias escolares utilizando HTML, Bootstrap e Vue.js 3.

A aplicação permite que o usuário informe duas notas, calcule a média automaticamente e verifique a situação do aluno.

A regra utilizada é:

- **Média maior ou igual a 7:** Aprovado.
- **Média menor que 7:** Em recuperação.

O sistema também possui validação dos campos, permite inserir números decimais e apresenta um layout responsivo, adaptando-se a diferentes tamanhos de tela.

## 3. Tecnologias utilizadas

- **HTML5:** estruturação da página.
- **Bootstrap 5:** estilização e organização responsiva dos elementos.
- **JavaScript:** implementação da lógica dos cálculos.
- **Vue.js 3:** gerenciamento dos dados e atualização dinâmica dos resultados.

## 4. Como executar o projeto

Para executar a aplicação, siga os passos:

1. Baixe ou clone este repositório do GitHub.
2. Localize o arquivo `index.html`.
3. Abra o arquivo em um navegador, como Google Chrome ou Firefox.
4. Digite a primeira nota.
5. Digite a segunda nota.
6. Clique no botão **Calcular**.
7. Confira a média e a situação apresentada na tela.

**Observação:** é necessário ter conexão com a internet para carregar as bibliotecas Vue.js e Bootstrap utilizadas pelo projeto.

## 5. Testes realizados

| Entrada ou ação | Resultado esperado | O que observamos |
|---|---|---|
| Notas 8 e 6 | Média 7,0 · Aprovado | A média exibida foi 7,0, acompanhada da mensagem "Aprovado", conforme esperado. |
| Notas 6,5 e 7 | Média 6,75 · Em recuperação | A média exibida foi 6,75, acompanhada da mensagem "Em recuperação", conforme esperado. |
| Notas 0 e 10 | Média 5,0 · Em recuperação | A média exibida foi 5,0, acompanhada da mensagem "Em recuperação", conforme esperado. |
| Notas 11 e 8 | O navegador indica que 11 excede o limite. | O navegador impediu a validação da nota 11 e exibiu o aviso "O valor deve ser menor ou igual a 10". |
| Primeiro campo vazio e 8 | O navegador solicita o preenchimento. | O navegador impediu o cálculo e exibiu o aviso "Preencha este campo", indicando que a primeira nota é obrigatória. |
| Alterar uma nota depois de calcular | A mensagem anterior desaparece. | Ao alterar o valor de um dos campos após o cálculo, a mensagem anterior deixou de ser exibida, indicando que o resultado é atualizado ou removido após a alteração. |
| Diminuir e ampliar a janela | Os campos passam de uma coluna para duas a partir de 768 px. | Em uma tela mais estreita, os campos ficaram organizados em uma coluna; em uma tela mais larga, passaram a ser exibidos lado a lado, conforme o comportamento responsivo esperado. |

## 6. Responsividade

A aplicação utiliza o sistema de colunas do Bootstrap para adaptar os campos do formulário ao tamanho da tela.

- Em telas pequenas, os campos aparecem um abaixo do outro.
- Em telas médias ou maiores, os campos aparecem lado a lado.

A organização utiliza as classes `col-12` e `col-md-6`.

## 7. Captura de tela

Abaixo será adicionada uma captura de tela da aplicação em uma janela estreita, conforme solicitado na atividade.

**Imagem do projeto:**

![Imagem do Projeto](evidencias/teste-01.png)

## 8. Considerações finais

O desenvolvimento deste projeto permitiu praticar conceitos de HTML, Bootstrap, JavaScript e Vue.js 3.

Também foi possível compreender a utilização de variáveis, funções, eventos, estruturas condicionais, validação de formulários e criação de páginas responsivas.

O projeto foi desenvolvido em dupla, com o objetivo de aplicar na prática os conhecimentos estudados em sala de aula.
