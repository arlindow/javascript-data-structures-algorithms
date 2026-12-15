function calcularDesconto(preco, percentual) {
    
    return preco - (preco * (percentual / 100));
}

console.log(calcularDesconto(200,10));
