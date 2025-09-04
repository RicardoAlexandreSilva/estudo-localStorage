
let base = []

let usuario1 ={
    'id':1,
    'nome': 'alexandre',
    'idade': 50,
    'email': 'silva@email.com',

}

let usuario2 ={
    'id':2,
    'nome': 'costa',
    'idade': 50,
    'email': 'alex@email.com',

}
//adicionar elementos em um arry usamos o push

base.push(usuario1)
base.push(usuario2)
console.log(base)

//CRUD
//criar update
localStorage.setItem('bd',JSON.stringify(base))

//ler

console.log(JSON.parse(localStorage.getItem('bd')))

//apagar
 localStorage.removeItem('bd')

 //criar funções

function criarChave( chave , objeto){
    localStorage.setItem(chave , JSON.stringify(objeto))
 }

 function lerChave(chave){
    return JSON.parse(localStorage.getItem(chave))
 }

 function apagarChave(chave){
    localStorage.removeItem(chave)
 }

 criarChave('user',{'nome': 'alex' , 'id':1})
 apagarChave('user')
 console.log(lerChave('user'))