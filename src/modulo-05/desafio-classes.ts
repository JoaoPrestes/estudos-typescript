abstract class ContaBancaria {
  private static totalContas = 0;

  constructor(
    readonly numero: string,
    public titular: string,
    protected saldo: number = 0,
  ) {
    if (saldo < 0) {
      throw new Error("Saldo invalido!");
    }
    ContaBancaria.totalContas++;
  }

  static getTotalContas(): number {
    return ContaBancaria.totalContas;
  }

  get saldoAtual(): number {
    return this.saldo;
  }

  depositar(valor: number): void {
    if (valor <= 0) {
      throw new Error("Valor de deposito invalido");
    }

    this.saldo += valor;
  }

  abstract sacar(valor: number): void;
}

class ContaCorrente extends ContaBancaria {
  private readonly taxaSaque = 2.5;

  sacar(valor: number): void {
    const somaTaxa = valor + this.taxaSaque;
    if (valor <= 0) {
      throw new Error("Valor invalido!");
    }
    if (somaTaxa > this.saldo) {
      throw new Error("Saldo insuficiente!");
    }

    this.saldo -= somaTaxa;
  }
}

class ContaPoupanca extends ContaBancaria {
  private taxaRendimento: number;

  constructor(
    numero: string,
    titular: string,
    saldoInicial: number,
    taxaRendimento: number,
  ) {
    super(numero, titular, saldoInicial);
    this.taxaRendimento = taxaRendimento;
  }

  sacar(valor: number): void {
    if (valor <= 0) {
      throw new Error("Valor invalido!");
    }
    if (valor > this.saldo) {
      throw new Error("Saldo insuficiente!");
    }

    this.saldo -= valor;
  }

  aplicarRendimento(): void {
    this.saldo += this.saldo * this.taxaRendimento;
  }
}

let cliente_1 = new ContaCorrente("0001", "Pessoa Fisica", 1000);

cliente_1.depositar(500);
console.log(
  `Cliente ${cliente_1.numero} - Saldo atual : ${cliente_1.saldoAtual}`,
);
cliente_1.sacar(500);
console.log(`Saldo atual pos-saque: ${cliente_1.saldoAtual}`);

let cliente_2 = new ContaPoupanca("0002", "Pessoa Juridica", 10000, 0.025);

console.log(
  `Cliente ${cliente_2.numero} - saldo atual: ${cliente_2.saldoAtual}`,
);
cliente_2.sacar(500);
console.log(`Saldo atual pos-saque: ${cliente_2.saldoAtual}`);
cliente_2.aplicarRendimento();
console.log(`Saldo atual com rendimento: ${cliente_2.saldoAtual}`);

try{
  cliente_1.sacar(10000)
}
catch(erro){
  if()
  {}
}


console.log(`\nContas bancarias abertas: ${ContaBancaria.getTotalContas()}`);
