'use strict'

const dadosPessoais = {
    nome: "Maria",
    email: "maria@email.com"
};
const dadosProfissionais = {
    profissao: "Desenvolvedora",
    experiencia: 2
};

const perfil = {...dadosPessoais, ...dadosProfissionais};

for (let chave of Object.keys(perfil)) {
    console.log(chave);
};

console.log('--------------------');
for (let valor of Object.values(perfil)) {
    console.log(valor);
};

console.log('--------------------');
for (let [chave, valor] of Object.entries(perfil)) {
    console.log(`${chave}: ${valor}`);
};