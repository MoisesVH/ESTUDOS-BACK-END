'use strict'

const curriculo = {
    nome: '',
    email: '',
    telefone: '',
    profissao: '',
    habilidades: [],
    experiencias: [],
    formacoes: []
};

curriculo.nome = 'Moisés Viana Honorato';
curriculo.email = 'moises@exemplo.com';
curriculo.telefone = '(79) 99999-9999';
curriculo.profissao = 'Desenvolvedor Back-End';
curriculo.habilidades = ['JavaScript', 'Node.js', 'Express', 'MongoDB'];
curriculo.experiencias = ['Desenvolvedor Back-End', 'Estágio em Desenvolvimento Web'];
curriculo.formacoes = ['Ciência da Computação', 'Curso de Desenvolvimento Web'];

console.log(curriculo);