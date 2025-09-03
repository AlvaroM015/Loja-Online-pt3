import { produtos } from "./objetos.js"


// Desetruturação 
//Forma reduzida de coletar dados de um Array(indice),
//Ou de obejetos,pegando as propriedades 
const numeros = [10, 20, 30];
const a = numeros[0];
const b = numeros[1];
const c = numeros[2];

console.log(a,b,c);

// Usando desestruturação em arrays

const [x, y, z]= numeros;
console.log(x);
console.log(y);
console.log(z);

// Pulando um valor 
const[primeirovalor, ,terceirovalor] = numeros;
console.log(primeirovalor);
console.log(terceirovalor);

// Desestruturação de Objetos
// Retornar as propiedades desejadas 
const pessoas = {user : 'Tati', idade: 37}

//sem desestruturação 
const user1 = pessoas.user;
const idade1= pessoas.idade;
console.log(user1, idade1);

//com desestruturação

const {user, idade} = pessoas;
console.log(user, idade);

console.log(produtos);

const {nome: nomeProduto, preco: precoProduto} = produtos[2];
console.log(nomeProduto, precoProduto);



