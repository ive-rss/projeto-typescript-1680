import { Conta } from "./Conta.ts";
import { Transacao } from "./Transacao.ts";

export class ContaPoupanca extends Conta {
  private _taxaJuros: number;

  constructor(numero: string, taxaJuros: number) {
    super(numero);
    this._taxaJuros = taxaJuros;
  }

  protected podeSacar(valor: number): boolean {
    return valor <= this.saldo;
  }

  public renderJuros(): void {
    if (this.saldo <= 0) return;

    const rendimento = this.saldo * this._taxaJuros;

    this.adicionarSaldo(rendimento);

    const transacao = Transacao.criarJuros(rendimento);
    this.registrarTransacao(transacao);
  }

  public toJSON() {
    return {
      ...super.toJSON(),
      taxaJuros: this._taxaJuros
    };
  }
}