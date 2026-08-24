const nome = window.prompt("Digite seu nome: ");

const anoNasc = Number( window.prompt("Digite o ano de seu nascimento: "),);

const cidade = window.prompt("Digite o nome de sua cidade: ");

const salario = Number(window.prompt("Digite seu salário: "));

document.write(`Seu nome: ${nome}<br>`);

document.write(`Sua idade: ${2026 - anoNasc}<br>`);

document.write(`Sua cidade em letras maiúsculas: ${cidade.toUpperCase()}<br>`,);

document.write(`Seu salário em dólar americano: ${salario.toLocateString('pt-br', {style:'currency', currency: 'USD'})} <br>`,);