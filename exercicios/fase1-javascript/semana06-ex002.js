'use strict'

const conta = {
    titular: 'Moisés',
    saldo: 1613.00,

    mostrarSaldo: function() {
        console.log(`O saldo de ${this.titular} é de R$ ${this.saldo.toFixed(2)}`);
    }
};

conta.mostrarSaldo();