'use strict'

/**
 *  Objetos
 * 
 *      Objetos são estruturas de dados que armazenam dados com pares de chaves/valores, cada par de chave/valor é chamado de propriedade do objeto, 
 *  e cada valor pode ser de qualquer tipo de dado, incluindo outros objetos e até funções.
 * 
 *  Sintaxe:
 *      
 *      Objeto literal:
 *          let nomeObjeto = {
 *              chave1: valor1,
 *              chave2: valor2,
 *              chave3: valor3
 *          };
 *      
 *      Objeto criado com new:
 *          let nomeObjeto = new Object();
 * 
 *      Objeto criado com Object.create():
 *          let nomeObjeto = Object.create(prototype);
 *      
 *      Essas são as formas mais comuns de criar objetos em JavaScript, todo obejeto criado de forma literal ou utilizando new Objetct() possui o 
 *  Object.prototype como prototipo, os objetos prototipos definem os metodos e propriedades que serão herdados pelos objetos criados a partir deles.
 *      Utilizando o Object.create() podemos criar um objeto com um prototipo diferente do Object.prototype, ou seja, podemos criar um objeto que herda 
 *  de outro objeto.
 * 
 *  Exemplo:
 */

let tela = {
    largura: 1920,              // Propriedade do objeto tela
    altura: 1080,               // Propriedade do objeto tela
    polegadas:32,               // Propriedade do objeto tela
    tipo: 'OLED',               // Propriedade do objeto tela

    exibirInfo: function() {    // Propriedade do objeto que armazena uma função, também chamada de método do objeto
        console.log(`A tela possui largura de ${this.largura} pixels, altura de ${this.altura} pixels e é do tipo ${this.tipo}.`);
    }
};

/**
 * 
 *  Herança
 * 
 *      A herança é um conceito da programação orientada a objetos que permite que um objeto herde propriedades e métodos de outro objeto, todos os objetos
 *  em JavaScript possuem um prototipo, que é um objeto do qual eles herdam propriedades e métodos, todos objetos herdam do Object.prototype, que é o 
 *  prototipo de todos os objetos em JavaScript, e por isso todos os objetos possuem métodos e propriedades herdadas do Object.prototype.
 *      Quando utilizamos o Object.create() para criar um objeto, podemos definir qual será o prototipo do objeto criado, e assim podemos criar uma cadeia de 
 *  prototipos, onde um objeto herda de outro objeto, que herda de outro objeto, e assim por diante.
 * 
 *  Acessando propriedades e métodos de um objeto:
 *      
 *      Podemos acessar e modificar as propriedades e métodos de um objeto utilizando a notação de ponto ou a notação de colchetes.
 * 
 *  Sintaxe:
 * 
 *      nomeObjeto.chave;           // Notação de ponto
 * 
 *      nomeObjeto['chave'];        // Notação de colchetes
 * 
 *  Exemplo:
 */

tela.exibirInfo();                  // Acessando o método exibirInfo() do objeto tela utilizando a notação de ponto
console.log(tela['largura']);       // Acessando a propriedade largura do objeto tela utilizando a notação de colchetes

tela['altura'] = 720;               // Modificando a propriedade altura do objeto tela utilizando a notação de colchetes
tela.largura = 1280;                // Modificando a propriedade largura do objeto tela utilizando a notação de ponto

tela['exibirInfo']();               // Acessando o método exibirInfo() do objeto tela utilizando a notação de colchetes

/**
 *  percorrendo as propriedades de um objeto:
 * 
 *      Podemos percorrer as propriedades de um objeto utilizando o for/in, que percorre todas as propriedades enumeráveis de um objeto, incluindo as
 *  propriedades herdadas do prototipo.
 * 
 *  Sintaxe:
 *  
 *      for (let chave in nomeObjeto) {
 *          nomeObjeto[chave];          // com for/in consguimos recuperar a chave em cada iteração, e com a chave podemos acessar o valor da propriedade
 *                                      // do objeto utilizando a notação de colchetes, nessa situação a notação de ponto não funciona.
 *      };
 *      
 *      Também é possivel percorrer as propriedades de um objeto utilizando for/of junto com Object.keys(), Object.values() e Object.entries(), que 
 *  retornam arrays com as chaves, valores e pares chave-valor do objeto, respectivamente, e podemos percorrer esses arrays.
 * 
 *  Sintaxe:
 * 
 *      for (let chave of Object.keys(nomeObjeto)) {
 *          console.log(nomeObjeto[chave]);           // com Object.keys consguimos recuperar a chave em cada iteração, e com a chave podemos acessar o valor da propriedade.
 *      };
 * 
 *      for (let valor of Object.values(nomeObjeto)) {
 *          console.log(valor);                      // com Object.values consguimos recuperar o valor em cada iteração.
 *      };
 * 
 *      for (let [chave, valor] of Object.entries(nomeObjeto)) {
 *          console.log(`Chave: ${chave}, Valor: ${valor}`);    // com Object.entries consguimos recuperar a chave e o valor em cada iteração.
 *      };
 * 
 *  Exemplos:
 */

for (let chave in tela) {
    console.log(`Chave: ${chave}, Valor: ${tela[chave]}`);      // Percorrendo as propriedades do objeto tela utilizando for/in
};

for (let chave of Object.keys(tela)) {
    console.log(`Chave: ${chave}`);                             // Percorrendo as propriedades do objeto tela utilizando for/of e Object.keys()
};

for (let valor of Object.values(tela)) {
    console.log(`Valor: ${valor}`);                             // Percorrendo os valores do objeto tela utilizando for/of e Object.values()
};

for (let [chave, valor] of Object.entries(tela)) {
    console.log(`Chave: ${chave}, Valor: ${valor}`);            // Percorrendo as propriedades do objeto tela utilizando for/of e Object.entries()
};

/**
 *  Métodos herdados do Object.prototype:
 *         
 *      toString(): retorna uma string representando o objeto.
 *      valueOf(): retorna o valor primitivo do objeto.
 *      toLocaleString(): retorna uma string representando o objeto, de acordo com a localidade.
 * 
 *  Exemplos:
 */

console.log(tela.toString());                       // Retorna uma string representando o objeto tela
console.log(tela.valueOf());                        // Retorna o valor primitivo do objeto tela
console.log(tela.toLocaleString());                 // Retorna uma string representando o objeto tela, de acordo com a localidade

/** 
 *      Geralmente esses metodos são sobrescritos para que o objeto tenha um comportamento diferente do padrão, como por exemplo, o método toString() do objeto
 *  tela poderia ser sobrescrito para retornar uma string com as informações da tela, ao invés de retornar [object Object].
 */

/**
 *  Serialização de objetos
 *      
 *      Podemos serializar um objeto em uma string JSON utilizando o método JSON.stringify(), que converte um objeto em uma string JSON, e podemos desserializar
 *  uma string JSON em um objeto utilizando o método JSON.parse(), que converte uma string JSON em um objeto.
 * 
 *  Exemplos:
 */

let telaJSON = JSON.stringify(tela);        // Serializando o objeto tela em uma string JSON
console.log(telaJSON);                      // Exibindo a string JSON do objeto tela

tela = JSON.parse(telaJSON);                // Desserializando a string JSON em um objeto
console.log(tela);                          // Exibindo o objeto desserializado      