# 🏆 Calculadora de Partidas Rankeadas
 
Programa em JavaScript que calcula o saldo de vitórias de cada jogador (vitórias − derrotas) e o classifica em um nível, de Ferro a Imortal. A lógica foi organizada em funções, e os jogadores têm a temática de **O Senhor dos Anéis**.
 
Este projeto foi desenvolvido como desafio da **Formação em Linguagem de Programação da DIO**, para praticar **variáveis, operadores, laços de repetição, estruturas de decisão e funções**.
 
---
 
## 📋 Sumário
 
- [Sobre o desafio](#-sobre-o-desafio)
- [Como executar](#-como-executar)
- [O código](#-o-código)
- [Saída esperada](#-saída-esperada)
- [O que foi utilizado, como e por quê](#-o-que-foi-utilizado-como-e-por-quê)
- [Decisões de lógica](#-decisões-de-lógica)

 
---
 
## 🎯 Sobre o desafio
 
O enunciado pedia uma **função** que recebe a quantidade de vitórias e derrotas de um jogador, calcula o saldo (`vitórias - derrotas`) e retorna o resultado para uma variável, classificando o jogador em um nível.
 
**Tabela de níveis do enunciado:**
 
| Valor            | Nível     |
| ---------------- | --------- |
| menor que 10     | Ferro     |
| 11 a 20          | Bronze    |
| 21 a 50          | Prata     |
| 51 a 80          | Ouro      |
| 81 a 90          | Diamante  |
| 91 a 100         | Lendário  |
| 101 ou mais      | Imortal   |
 
**Mensagem de saída exigida:**
 
```
O Herói tem de saldo de {saldoVitorias} está no nível de {nivel}
```
 
---
 
## ▶️ Como executar
 
É necessário ter o [Node.js](https://nodejs.org/) instalado.
 
```bash
# 1. Clone o repositório
git clone https://github.com/SEU-USUARIO/NOME-DO-REPOSITORIO.git
 
# 2. Entre na pasta do projeto
cd NOME-DO-REPOSITORIO
 
# 3. Execute o arquivo
node index.js
```
 
> Também é possível colar o código no console do navegador (F12 → aba Console).
 
---
 
## 💻 O código
 
```javascript
function calcularNivel(vitorias, derrotas) {
    const saldoVitorias = vitorias - derrotas;
    let nivel;
 
    if (saldoVitorias <= 10) nivel = "Ferro";
    else if (saldoVitorias <= 20) nivel = "Bronze";
    else if (saldoVitorias <= 50) nivel = "Prata";
    else if (saldoVitorias <= 80) nivel = "Ouro";
    else if (saldoVitorias <= 90) nivel = "Diamante";
    else if (saldoVitorias <= 100) nivel = "Lendário";
    else nivel = "Imortal";
 
    return { saldoVitorias, nivel };
}
 
function montarMensagem(nome, saldoVitorias, nivel) {
    return `O Herói ${nome} tem de saldo de ${saldoVitorias} está no nível de ${nivel}`;
}
 
const jogadores = [
    { nome: "Frodo", vitorias: 25, derrotas: 15 },
    { nome: "Gandalf", vitorias: 40, derrotas: 20 },
    { nome: "Aragorn", vitorias: 70, derrotas: 30 },
    { nome: "Legolas", vitorias: 130, derrotas: 40 },
    { nome: "Gimli", vitorias: 150, derrotas: 50 },
    { nome: "Boromir", vitorias: 200, derrotas: 50 },
    { nome: "Éomer", vitorias: 100, derrotas: 50 },
    { nome: "Théoden", vitorias: 100, derrotas: 30 },
    { nome: "Faramir", vitorias: 100, derrotas: 49 },
    { nome: "Pippin", vitorias: 131, derrotas: 50 },
    { nome: "Gollum", vitorias: 5, derrotas: 12 }
];
 
for (const jogador of jogadores) {
    const resultado = calcularNivel(jogador.vitorias, jogador.derrotas);
    const mensagem = montarMensagem(jogador.nome, resultado.saldoVitorias, resultado.nivel);
    console.log(mensagem);
}
```
 
---
 
## 🖥️ Saída esperada
 
```
O Herói Frodo tem de saldo de 10 está no nível de Ferro
O Herói Gandalf tem de saldo de 20 está no nível de Bronze
O Herói Aragorn tem de saldo de 40 está no nível de Prata
O Herói Legolas tem de saldo de 90 está no nível de Diamante
O Herói Gimli tem de saldo de 100 está no nível de Lendário
O Herói Boromir tem de saldo de 150 está no nível de Imortal
O Herói Éomer tem de saldo de 50 está no nível de Prata
O Herói Théoden tem de saldo de 70 está no nível de Ouro
O Herói Faramir tem de saldo de 51 está no nível de Ouro
O Herói Pippin tem de saldo de 81 está no nível de Diamante
O Herói Gollum tem de saldo de -7 está no nível de Ferro
```
 
---
 
## 🧠 O que foi utilizado, como e por quê
 
### 1. Variáveis
 
**O que são:** espaços nomeados na memória para guardar valores.
 
**Como foi usado:**
 
- `saldoVitorias`: guarda o resultado de `vitorias - derrotas`.
- `nivel`: guarda o nível calculado.
- `resultado`, `mensagem`: guardam o que as funções retornam.
- `jogadores`: guarda a lista de jogadores.
 
**Por que `const` e `let`:** `const` foi usado quando o valor não é reatribuído (`saldoVitorias`, `resultado`, `mensagem`, `jogadores`, `jogador`). `let` foi usado só em `nivel`, que é declarada vazia e recebe o valor dentro do `if`. Essa separação deixa claro o que pode e o que não pode mudar, e evita reatribuições acidentais.
 
---
 
### 2. Array de objetos
 
**O que são:** um *array* é uma lista ordenada, e um *objeto* agrupa informações relacionadas em pares `chave: valor`.
 
**Como foi usado:** cada jogador é um objeto com `nome`, `vitorias` e `derrotas`, e todos ficam dentro de um array.
 
```javascript
{ nome: "Frodo", vitorias: 25, derrotas: 15 }
```
 
**Por que:** os dados de um mesmo jogador ficam agrupados, em vez de espalhados em três arrays paralelos que poderiam sair de sincronia. O array permite processar todos os jogadores com o mesmo código.
 
---
 
### 3. Operadores
 
| Operador | Tipo       | Uso no código                                   |
| -------- | ---------- | ----------------------------------------------- |
| `-`      | Aritmético | Calcula o saldo (`vitorias - derrotas`)         |
| `<=`     | Comparação | Verifica se o saldo está dentro do limite da faixa |
| `=`      | Atribuição | Guarda valores nas variáveis                    |
| `.`      | Acesso     | Lê propriedades do objeto (`jogador.nome`)      |
 
**Por que `<=`:** os limites das faixas (10, 20, 50, 80, 90, 100) pertencem ao nível mais baixo. Com `<=`, um saldo de exatamente 50 é Prata, e não cai em uma lacuna.
 
---
 
### 4. Funções
 
**O que são:** blocos de código com nome, escritos uma vez e usados quantas vezes for preciso.
 
**Como foi usado:** duas funções, cada uma com uma responsabilidade.
 
```javascript
function calcularNivel(vitorias, derrotas) { ... }
function montarMensagem(nome, saldoVitorias, nivel) { ... }
```
 
- **Parâmetros:** são os dados que a função recebe (`vitorias`, `derrotas`, `nome`...). Existem apenas dentro dela.
- **Argumentos:** são os valores passados na chamada (`jogador.vitorias`, `resultado.nivel`...). Eles são entregues aos parâmetros **na mesma ordem**.
- **`return`:** devolve o resultado para quem chamou a função, que pode guardá-lo em uma variável (`const resultado = calcularNivel(...)`).
 
**Por que usar funções:** sem elas, o `if/else if` teria de ser copiado para cada jogador. Com a função, a lógica existe em um lugar só, e qualquer mudança nas faixas é feita uma única vez.
 
**Por que `return` em vez de `console.log` dentro da função:** a função só calcula, e quem a chamou decide o que fazer com o resultado (exibir, guardar, enviar). Isso a torna reutilizável.
 
**Por que duas funções:** é o princípio da **responsabilidade única**. `calcularNivel` cuida da lógica, e `montarMensagem` cuida do texto. Alterar a mensagem não arrisca quebrar o cálculo, e vice-versa. Cada uma também pode ser testada separadamente.
 
---
 
### 5. Retornando um objeto
 
```javascript
return { saldoVitorias, nivel };
```
 
Uma função só retorna **um** valor, mas aqui são necessários dois (saldo e nível). A solução é agrupá-los em um objeto. A forma `{ saldoVitorias, nivel }` é um atalho do JavaScript para `{ saldoVitorias: saldoVitorias, nivel: nivel }`, usado quando o nome da propriedade é igual ao da variável.
 
---
 
### 6. Estrutura de decisão: `if / else if / else`
 
**Como foi usado:** uma cadeia de condições verificadas de cima para baixo. A primeira verdadeira define o nível, e as demais são ignoradas.
 
**Por que `else if` em cadeia:** as faixas são mutuamente exclusivas e ordenadas, então a cadeia garante que **exatamente um** nível seja atribuído. O `else` final cobre qualquer valor acima de 100.
 
---
 
### 7. Laço de repetição: `for...of`
 
```javascript
for (const jogador of jogadores) { ... }
```
 
**Como foi usado:** a cada volta, `jogador` recebe o próximo objeto do array, e o corpo do laço chama as duas funções para ele.
 
**Por que `for...of`:** é a forma mais direta de percorrer todos os itens de um array, sem controlar índices manualmente. Adicionar um jogador novo é só incluir uma linha no array.
 
---
 
### 8. Template literals
 
```javascript
`O Herói ${nome} tem de saldo de ${saldoVitorias} está no nível de ${nivel}`
```
 
**Por que:** strings entre crases permitem inserir variáveis com `${}`, o que é mais legível do que concatenar com `+`.
 
---
 
## 🔍 Decisões de lógica
 
### O nível é definido pelo saldo, não só pelas vitórias
 
O enunciado diz "Se *vitórias* for menor do que 10...", mas também pede que o saldo seja calculado com `vitórias - derrotas` e exibido na mensagem de saída. Por isso, a classificação foi feita **sobre o saldo**, que é o valor mostrado na saída. Se o critério fosse apenas o número de vitórias, bastaria trocar `saldoVitorias` por `vitorias` nas condições.
 
### Só o limite superior em cada condição
 
Como o `else if` só é avaliado quando a condição anterior foi falsa, o limite inferior já está implícito. Isso evita repetir faixas completas como `saldo >= 11 && saldo <= 20` e torna o código mais curto.
 
### Lacuna em 10 no enunciado
 
O enunciado diz "menor do que 10" para Ferro e "entre 11 e 20" para Bronze, então o valor **10** não pertence a nenhuma faixa. Foi adotado `<= 10` para Ferro, a interpretação mais natural.
 
### Saldo negativo
 
Um jogador com mais derrotas do que vitórias tem saldo negativo (como Gollum, com −7). Como `-7 <= 10`, ele é classificado como Ferro, sem ficar sem nível.
 
### Valores-limite testados
 
| Saldo | Jogador | Nível     | O que o teste confirma               |
| ----- | ------- | --------- | ------------------------------------ |
| −7    | Gollum  | Ferro     | Saldo negativo                       |
| 10    | Frodo   | Ferro     | Limite superior de Ferro             |
| 20    | Gandalf | Bronze    | Limite superior de Bronze            |
| 50    | Éomer   | Prata     | Limite superior de Prata             |
| 51    | Faramir | Ouro      | Primeiro valor de Ouro               |
| 81    | Pippin  | Diamante  | Primeiro valor de Diamante           |
| 90    | Legolas | Diamante  | Limite superior de Diamante          |
| 100   | Gimli   | Lendário  | Limite superior de Lendário          |
| 150   | Boromir | Imortal   | Cai no `else` final                  |
 
---

  
## 👤 Autor
 
**Rafael de Oliveira Marins**
 
- GitHub: [@rafaelmarins-dev](https://github.com/rafaelmarins-dev)
 
