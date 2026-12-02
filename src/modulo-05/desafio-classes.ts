abstract class ContaBancaria {
  private static totalContas = 0;

  constructor(
    readonly numero: string,
    titular: string,
    protected saldo: number = 0,
  ) {
    ContaBancaria.getTotalContas;
    if (saldo < 0) {
      throw new Error("Saldo invalido!");
    }
  }

  static getTotalContas(): number {
    return ContaBancaria.totalContas++;
  }

  get saldoAtual(): number {
    return this.saldo;
  }

  depositar(valor: number): void {
    if (valor <= 0) {
      throw new Error("Valor de deposito invalido");
    }
  }

  abstract sacar(valor: number): void;
}

class ContaCorrente extends ContaBancaria {
  private readonly taxaSaque = 2.5;

  sacar(valor: number): void {
    if (valor <= 0) {
      throw new Error("Valor invalido!");
    }
    if (valor > this.saldo) {
      throw new Error("Saldo insuficiente!");
    }
    const somaTaxa = valor + this.taxaSaque;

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
    const somaRendimento = this.saldo * this.taxaRendimento;

    this.saldo += somaRendimento;
  }
}

const cliente_1 = new ContaCorrente("0001", "Pessoa Fisica", 1.0);
const cliente_2 = new ContaPoupanca("002", "Pessoa Fisica", 1000, 0.2);
