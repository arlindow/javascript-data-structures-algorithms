const numeros = [15,8,42,3,27];

let maiorNumero = numeros[0];

for (let i = 1; i < numeros.length; i++) {
    if (numeros[i] > maiorNumero) {
        maiorNumero = numeros[i];
    }
}

console.log("O maior número do array é:", maiorNumero); 
