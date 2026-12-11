/**
  Gera o db.json usado pelo json-server, com 100 mesas.
  Uso: node scripts/gerar-db.js   (o script "npm run api" já faz isso)
 */
const fs = require('fs');
const path = require('path');

const TOTAL_MESAS = 100;

const CLIENTES = [
  'Matheus',
  'Thiago',
  'Ana',
  'Beatriz',
  'Carlos',
  'Daniela',
  'Eduardo',
  'Fernanda',
  'Gabriel',
  'Helena',
  'Igor',
  'Juliana',
  'Lucas',
  'Mariana',
  'Rafael',
  'Sofia',
];
const ATENDENTES = ['Leonercio', 'Ghabrichelson', 'Patrícia', 'Rodrigo'];

// Gerador pseudoaleatório com semente fixa: as mesas saem iguais a cada execução,
// só os horários mudam.
let semente = 42;
function aleatorio() {
  semente = (semente * 16807) % 2147483647;
  return (semente - 1) / 2147483646;
}
const inteiro = (min, max) => Math.floor(aleatorio() * (max - min + 1)) + min;
const escolher = lista => lista[inteiro(0, lista.length - 1)];
const minutosAtras = minutos =>
  new Date(Date.now() - minutos * 60000).toISOString();

let proximaComanda = 1;

function gerarMesa(numero) {
  const mesa = {
    id: String(numero),
    numero,
    atendente: null,
    comandas: [],
    abertaEm: null,
    ultimoPedidoEm: null,
  };

  const sorteio = aleatorio();
  if (sorteio < 0.4) {
    return mesa; // 40% livres
  }

  mesa.atendente = escolher(ATENDENTES);
  const qtdComandas = inteiro(1, 3);
  const semPedido = sorteio < 0.5; // 10% abertas, mas ainda sem pedido
  const ociosa = !semPedido && sorteio < 0.7; // 20% ociosas

  for (let i = 0; i < qtdComandas; i++) {
    mesa.comandas.push({
      id: proximaComanda++,
      // Com 1 comanda, quase sempre tem nome; com várias, metade fica sem nome.
      cliente:
        qtdComandas === 1 || aleatorio() < 0.5 ? escolher(CLIENTES) : null,
      pessoas: inteiro(1, 4),
      valor: semPedido ? 0 : Math.round(aleatorio() * 20000) / 100,
    });
  }

  if (semPedido) {
    mesa.abertaEm = minutosAtras(inteiro(1, 5));
  } else {
    const minutosSemPedido = ociosa ? inteiro(15, 60) : inteiro(0, 14);
    mesa.ultimoPedidoEm = minutosAtras(minutosSemPedido);
    mesa.abertaEm = minutosAtras(minutosSemPedido + inteiro(5, 90));
  }
  return mesa;
}

const mesas = Array.from({ length: TOTAL_MESAS }, (_, i) => gerarMesa(i + 1));
const destino = path.join(__dirname, '..', 'db.json');
fs.writeFileSync(destino, JSON.stringify({ mesas }, null, 2));
console.log(`db.json gerado com ${mesas.length} mesas`);
