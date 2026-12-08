# Documentação do Site — Portfólio Enzo Gurgel
 
Documentação gerada a partir dos arquivos `index.html`, `style.css` e `script.js` com auxílio de Inteligência Artificial.
 
---
 
## 1. Visão geral
 
Página única (single page) de portfólio com:
 
- Cabeçalho de apresentação (nome, curso, link de âncora).
- Seção "Projetos" com 6 cards.
- Busca por texto e filtro por categoria, aplicados em tempo real (sem recarregar a página).
- Rodapé com nome e telefone.
 
Não usa framework nem backend. Tecnologias: HTML, CSS e JavaScript puro.
 
## 2. Estrutura de arquivos
 
| Arquivo | Função |
|---|---|
| `index.html` | Estrutura e conteúdo (cabeçalho, filtros, cards, rodapé) |
| `style.css` | Aparência e layout (variáveis, grid, estados) |
| `script.js` | Lógica de busca e filtro |
 
`style.css` é carregado no `<head>`. `script.js` é carregado com `defer`, ou seja, só executa depois que o HTML inteiro foi lido (por isso os `querySelector` encontram os elementos).
 
## 3. HTML (`index.html`)
 
### 3.1 Cabeçalho (`header.hero`)
- `p.role`: "Portifólio · Desenvolvimento de Interfaces".
- `h1`: "Enzo Gurgel".
- `h3`: "Estudante de ADS que está no 2º Semestre no UniCEUB".
- `a[href="#projetos"]`: link âncora que rola até a seção de projetos.
 
### 3.2 Filtros (`div.filters`)
| Elemento | ID | Função |
|---|---|---|
| `input[type=search]` | `busca` | Texto digitado pelo usuário (placeholder "Ex. Python") |
| `select` | `categoria` | Opções: Todas (valor vazio), Web, Automação, Dados |
| `button[type=button]` | `limpar` | Reseta busca e categoria |
 
As `<option>` de categoria não têm atributo `value`, então o valor de cada uma é o próprio texto ("Web", "Automação", "Dados"). A opção "Todas" tem `value=""`.
 
### 3.3 Mensagem de status
`<p id="status" role="status">`: informa quantos projetos estão visíveis. O `role="status"` faz leitores de tela anunciarem a mudança. O texto inicial ("6 projetos encontrados") é fixo no HTML e é sobrescrito pelo JavaScript ao carregar.
 
### 3.4 Lista de projetos (`div#lista.grid`)
Cada projeto é um `<article class="project" data-categoria="...">` com:
 
1. `p.category`: categoria exibida.
2. `h3`: título.
3. `p`: descrição.
4. `p.stack`: tecnologias.
 
O atributo `data-categoria` é o que o filtro de categoria usa.
 
| # | Título | Categoria | Stack |
|---|---|---|---|
| 1 | Calculadora de Média | Web | HTML · Bootstrap · Vue |
| 2 | Painel de evasão | Dados | Python · Pandas · Plotly |
| 3 | Organizador de acervo | Automação | Python · CSV |
| 4 | Vitrine de projetos | Web | HTML · CSS · JavaScript |
| 5 | Análise de atendimentos | Dados | Python · Pandas |
| 6 | Relatório semanal | Automação | Python · OpenPyXL |
 
### 3.4 Rodapé
Nome, "Portfólio demonstrativo" e telefone.
 
## 4. JavaScript (`script.js`)
 
### 4.1 `normalizar(texto)`
Padroniza o texto para comparação:
 
1. `normalize('NFD')`: separa letras e acentos (ex.: `ã` vira `a` + til).
2. `replace(/[\u0300-\u036f]/g, '')`: remove os acentos.
3. `toLowerCase()`: tudo minúsculo.
4. `trim()`: remove espaços nas pontas.
 
Efeito: buscar "automacao", "AUTOMAÇÃO" ou " Automação " encontra o mesmo resultado.
 
### 4.2 Elementos capturados
- `busca` (`#busca`), `categoria` (`#categoria`), `statusMsg` (`#status`).
- `cards`: `NodeList` com todos os `#lista .project` (capturada uma vez, ao carregar).
 
### 4.3 `atualizarProjetos()`
Executada a cada interação. Para cada card:
 
1. **Texto do card:** junta o `textContent` de todos os filhos diretos (categoria, título, descrição, stack) em uma string.
2. **Busca:** `corresponde` = o texto normalizado do card contém o termo normalizado. Termo vazio sempre corresponde (`includes('')` é `true`).
3. **Categoria:** `categoriaCorreta` = nenhuma categoria selecionada **ou** `card.dataset.categoria` igual ao valor do select.
4. **Visibilidade:** `card.hidden = !(corresponde && categoriaCorreta)`. O card só aparece se passar nos dois filtros (lógica AND).
5. **Contagem:** incrementa `quantidade` para cada card visível.
 
Ao final, atualiza `statusMsg.textContent`:
- 1 resultado: "1 projeto encontrado".
- 2 ou mais: "N projetos encontrados".
- 0: "Nenhum projeto encontrado."
 
### 4.5 Eventos
| Evento | Elemento | Ação |
|---|---|---|
| `input` | `#busca` | Chama `atualizarProjetos()` a cada tecla |
| `change` | `#categoria` | Chama `atualizarProjetos()` ao trocar a opção |
| `click` | `#limpar` | Zera `busca.value` e `categoria.value`, depois chama `atualizarProjetos()` |
| (carga) | — | `atualizarProjetos()` é chamada uma vez no fim do script para sincronizar o status inicial |
 
### 4.6 Fluxo
```
Usuário digita / escolhe categoria / clica em Limpar
        ↓
atualizarProjetos()
        ↓
Para cada card: busca (texto normalizado) AND categoria
        ↓
card.hidden = true/false  →  CSS [hidden] { display: none !important }
        ↓
Atualiza a mensagem de status
```
 
## 5. CSS (`style.css`)
 
### 5.1 Base
- `box-sizing: border-box` em todos os elementos.
- Variáveis em `:root`: `--header-bg` (azul `rgb(48,100,214)`) e `--body-bg` (off-white `rgb(250,246,246)`).
- `body`: sem margem, fundo `--body-bg`, texto preto, fonte `1rem`.
 
### 5.2 Componentes
| Seletor | Função |
|---|---|
| `.shell` | Contêiner centralizado, largura máxima 1120px, padding lateral 1.25rem |
| `.hero` | Fundo azul, texto claro, padding vertical fluido com `clamp(2.5rem, 7vw, 5.5rem)` |
| `h1` | Tamanho fluido com `clamp(2.6rem, 8vw, 5rem)` |
| `.filters` | Grid de 3 colunas (`2fr 1.33fr 0.67fr`), alinhado pela base (`align-items: end`) |
| `.filters input/select/button` | Largura total, altura mínima 2.55rem, borda e cantos arredondados; botão com cursor `pointer` e hover roxo claro |
| `.grid` | Grid de 3 colunas iguais (`repeat(3, minmax(0, 1fr))`), espaçamento 1rem |
| `.project` | Card branco, borda azul-roxa, topo de 4px na cor `--header-bg`, raio 12px, `height: 100%` |
| `.category`, `.stack` | Texto auxiliar menor, em tons de azul/cinza |
| `footer` | Borda superior e padding vertical |
| `:focus-visible` | Contorno roxo de 2px para navegação por teclado |
| `[hidden]` | `display: none !important` — essencial: garante que o atributo `hidden` esconda os cards mesmo com `display` definido por outras regras |
 
## 6. Pontos de atenção (problemas encontrados no código)
 
1. **Sem responsividade real.** Não há nenhuma `@media`. O `.grid` fica sempre com 3 colunas e `.filters` sempre com 3 colunas, mesmo em celular. O card "Calculadora de Média" diz "formulário responsivo", mas o próprio site não é responsivo nas colunas. Só o `clamp()` do `h1`/`.hero` e o `max-width` do `.shell` se adaptam.
2. **`lang="en"` no `<html>`** com conteúdo em português. Deveria ser `pt-BR` (afeta leitores de tela e tradução automática).
3. **Erro de digitação:** "Portifólio" → "Portfólio" (no `.role`; o rodapé está correto).
4. **Seletor `.filters` duplicado** (`align-items: end` aparece duas vezes) e `.filters` declarado em três blocos separados. Funciona, mas é redundante.
5. **Busca inclui a categoria.** Como o texto do card reúne todos os filhos, digitar "Web" ou "Dados" na busca também casa com o texto da categoria, não só com título/descrição/stack. Pode ser desejado, mas é um comportamento implícito.
6. **Filtro de categoria depende de igualdade exata.** `data-categoria` e o texto da `<option>` precisam ser idênticos (maiúsculas e acentos). Um erro de grafia em qualquer um dos dois faz o card nunca aparecer nesse filtro.
7. **Contador inicial duplicado.** "6 projetos encontrados" está fixo no HTML e também é calculado pelo JS. Se adicionar ou remover cards, o JS corrige, mas o HTML fica desatualizado até o script rodar.
8. **Dados pessoais públicos:** o telefone está no rodapé em texto aberto. Se o site for publicado, o número fica exposto a qualquer visitante e a robôs de coleta.
9. **Títulos fora de hierarquia:** há `h1` → `h3` (o `h3` do cabeçalho pula o `h2`). Acessibilidade e semântica pedem `h1` → `h2` → `h3`.
10. **Descrição dos cards não é um "formulário real".** Os cards são apenas texto estático: não há links para os projetos.
 
## 7. Como adicionar um novo projeto
 
1. Copiar um bloco `<article class="project">` dentro de `#lista`.
2. Ajustar `data-categoria` para um valor **idêntico** a uma `<option>` do select (ou criar a nova `<option>`).
3. Preencher `p.category`, `h3`, descrição e `p.stack`.
4. Nenhuma alteração no JS é necessária: ele lê os cards dinamicamente ao carregar.
