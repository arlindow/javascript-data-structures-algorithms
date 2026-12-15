function buscarProduto(produtos, nome) {
    for (let i = 0; i < produtos.length; i++) {
        if (produtos[i] === nome) {
            return 1;
        }
    }
    return -1;
}

const produtos = ["Cimento", "Areia", "Tijolo"]

console.log(buscarProduto(produtos, "Areia")); // true
console.log(buscarProduto(produtos, "Telha ")); // false   

