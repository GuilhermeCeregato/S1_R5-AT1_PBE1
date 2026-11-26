
const express = require('express');

const app = express();
const PORT = 3000;

// Verifica se os números recebidos são válidos
function validarNumeros(numUm, numDois) {
    return Number.isFinite(numUm) && Number.isFinite(numDois);
}

// 1. Rotas matemáticas usando parâmetros PATH

app.get('/soma/:numUm/:numDois', (req, res) => {
    const numUm = Number(req.params.numUm);
    const numDois = Number(req.params.numDois);

    if (!validarNumeros(numUm, numDois)) {
        return res.type('text').send('Erro: informe números válidos.');
    }

    res.type('text').send(`Resultado da soma: ${numUm + numDois}`);
});

app.get('/subtracao/:numUm/:numDois', (req, res) => {
    const numUm = Number(req.params.numUm);
    const numDois = Number(req.params.numDois);

    if (!validarNumeros(numUm, numDois)) {
        return res.type('text').send('Erro: informe números válidos.');
    }

    res.type('text').send(`Resultado da subtração: ${numUm - numDois}`);
});

app.get('/multiplicacao/:numUm/:numDois', (req, res) => {
    const numUm = Number(req.params.numUm);
    const numDois = Number(req.params.numDois);

    if (!validarNumeros(numUm, numDois)) {
        return res.type('text').send('Erro: informe números válidos.');
    }

    res.type('text').send(`Resultado da multiplicação: ${numUm * numDois}`);
});

app.get('/divisao/:numUm/:numDois', (req, res) => {
    const numUm = Number(req.params.numUm);
    const numDois = Number(req.params.numDois);

    if (!validarNumeros(numUm, numDois)) {
        return res.type('text').send('Erro: informe números válidos.');
    }

    if (numDois === 0) {
        return res.type('text').send('Erro: não é possível dividir por zero.');
    }

    res.type('text').send(`Resultado da divisão: ${numUm / numDois}`);
});

// 2. Calculadora usando QUERY PARAMETERS

app.get('/calculadora', (req, res) => {
    const operacao = req.query.operacao;
    const numUm = Number(req.query.numUm);
    const numDois = Number(req.query.numDois);

    if (!validarNumeros(numUm, numDois) ||
        req.query.numUm === undefined ||
        req.query.numDois === undefined) {
        return res.type('text').send('Erro: informe dois números válidos.');
    }

    let resultado;

    switch (operacao) {
        case 'soma':
            resultado = numUm + numDois;
            break;

        case 'subtracao':
            resultado = numUm - numDois;
            break;

        case 'multiplicacao':
            resultado = numUm * numDois;
            break;

        case 'divisao':
            if (numDois === 0) {
                return res.type('text').send('Erro: divisão por zero.');
            }
            resultado = numUm / numDois;
            break;

        default:
            return res.type('text').send('Erro: operação inválida.');
    }

    res.type('text').send(`Resultado: ${resultado}`);
});

// 3. Operação usando PATH e QUERY PARAMETERS

app.get('/operacao/:tipo', (req, res) => {
    const tipo = req.params.tipo;
    const numUm = Number(req.query.numUm);
    const numDois = Number(req.query.numDois);

    if (req.query.numUm === undefined ||
        req.query.numDois === undefined ||
        !validarNumeros(numUm, numDois)) {
        return res.type('text').send('Erro: informe dois números válidos.');
    }

    let resultado;

    switch (tipo) {
        case 'soma':
            resultado = numUm + numDois;
            break;

        case 'subtracao':
            resultado = numUm - numDois;
            break;

        case 'multiplicacao':
            resultado = numUm * numDois;
            break;

        case 'divisao':
            if (numDois === 0) {
                return res.type('text').send('Erro: divisão por zero.');
            }
            resultado = numUm / numDois;
            break;

        default:
            return res.type('text').send('Erro: operação inválida.');
    }

    res.type('text').send(`Resultado: ${resultado}`);
});

// 4. Verificar se o ano é bissexto

app.get('/ano/:ano', (req, res) => {
    const ano = Number(req.params.ano);

    if (!Number.isInteger(ano) || ano <= 0) {
        return res.type('text').send('Erro: informe um ano válido.');
    }

    if ((ano % 4 === 0 && ano % 100 !== 0) || ano % 400 === 0) {
        res.type('text').send(`O ano ${ano} é bissexto.`);
    } else {
        res.type('text').send(`O ano ${ano} não é bissexto.`);
    }
});

// 5. Saudação personalizada

app.get('/saudacao/:nome', (req, res) => {
    const nome = req.params.nome;
    const hora = Number(req.query.hora);

    if (req.query.hora === undefined ||
        !Number.isInteger(hora) || hora < 0 || hora > 23) {
        return res.type('text').send('Erro: informe uma hora entre 0 e 23.');
    }

    let saudacao;

    if (hora >= 5 && hora < 12) {
        saudacao = 'Bom dia';
    } else if (hora >= 12 && hora < 18) {
        saudacao = 'Boa tarde';
    } else {
        saudacao = 'Boa noite';
    }

    res.type('text').send(`${saudacao}, ${nome}!`);
});

// 6. Cálculo do IMC

app.get('/imc', (req, res) => {
    const peso = Number(req.query.peso);
    const altura = Number(req.query.altura);

    if (req.query.peso === undefined ||
        req.query.altura === undefined ||
        !Number.isFinite(peso) ||
        !Number.isFinite(altura) ||
        peso <= 0 || altura <= 0) {
        return res.type('text').send('Erro: informe peso e altura válidos.');
    }

    const imc = peso / (altura * altura);

    let classificacao;

    if (imc < 18.5) {
        classificacao = 'Baixo peso';
    } else if (imc < 25) {
        classificacao = 'Peso normal';
    } else if (imc < 30) {
        classificacao = 'Sobrepeso';
    } else {
        classificacao = 'Obesidade';
    }

    res.type('text').send(`IMC: ${imc.toFixed(2)} - ${classificacao}`);
});

// Inicialização do servidor

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
