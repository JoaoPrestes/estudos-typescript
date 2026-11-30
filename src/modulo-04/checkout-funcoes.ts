interface ItemCompra {
  nome: string;
  preco: number;
}

function somarItens(...itens: ItemCompra[]): number {
  let valorTotal = 0;
  for (const item of itens) {
    const { preco } = item; //preco recebe o valor de item a cada loop
    valorTotal += preco;
  }

  return valorTotal;
}

function aplicarDesconto(valor: number, descontoPercentual = 0): number {
  if (descontoPercentual < 0 || descontoPercentual > 100) {
    throw new Error("Numero invalido.");
  }
  const precoFinal = valor * (1 - descontoPercentual / 100);
  return precoFinal;
}

function exibirResumo(cliente: string, total: number, cupom?: string): void {
  if (cupom?.trim()) {
    console.log(
      `nome do cliente: ${cliente}\n valor total: ${total.toFixed(2)}\ncupom: ${cupom}`,
    );
  } else {
    console.log(
      `nome do cliente: ${cliente}\n valor total: ${total.toFixed(2)}`,
    );
  }
}

const resultadoSoma = somarItens(
  { nome: "bola", preco: 10 },
  { nome: "copo", preco: 10 },
);

const resultadoComDesconto = aplicarDesconto(resultadoSoma, 10);

exibirResumo("João", resultadoComDesconto);
