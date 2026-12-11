// Atividade práticas 02/02 - Event Loop

// Exercício 1
// Previsão: A > C > B
console.log("A");
setTimeout(() => console.log("B"), 0);
console.log("C");
// Resultado real: A > C > B
// O código síncrono roda primeiro, o setTimeout fica na fila para depois.

// Exercício 2
// Previsão: A > D > C > B
console.log("A");
setTimeout(() => console.log("B"), 200);
setTimeout(() => console.log("C"), 0);
console.log("D");
// Resultado real: A > D > C > B
// O setTimeout de 0ms roda antes do de 200ms.

// Exercício 3
// Previsão: A > E > C > D > B
console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve()
  .then(() => {
    console.log("C");
  })
  .then(() => {
    console.log("D");
  });
console.log("E");
// Resultado real: A > E > C > D > B
// Ordem: síncrono > microtask (promise) > macrotask (setTimeout)

// Exercício 4
// Previsão: Fim do loop > 0 > 1 > 2 > 3 > 4 > 5
for (let a = 0; a < 6; a++) {
  setTimeout(() => console.log(a), 0);
}
console.log("Fim do loop");
// Resultado real: Fim do loop > 0 > 1 > 2 > 3 > 4 > 5
// O console.log("Fim do loop") é síncrono, então sai primeiro. Os setTimeout
// ficam para depois.
// Com let, cada volta do loop cria uma variável "a" nova, então cada callback
// guarda o seu próprio valor (0 a 5). Com var existiria uma só variável
// compartilhada e todos os callbacks imprimiriam 6.

// Exercício 5
// Previsão: A > B > C > D
async function minhaFuncao() {
  console.log("B");
  await null;
  console.log("D");
}
console.log("A");
minhaFuncao();
console.log("C");
// Resultado real: A > B > C > D
// O código antes do await roda normalmente (síncrono). Quando chega no await,
// a função pausa e o resto dela vai para a fila de microtasks. Por isso o
// console.log("C") roda antes do console.log("D").
