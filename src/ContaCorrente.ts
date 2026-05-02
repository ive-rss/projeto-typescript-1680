import { Conta } from "./Conta.ts";

export class ContaCorrente extends Conta {
  private _limite: number;

  constructor(numero: string, limite: number) {
    super(numero);
    this._limite = limite;
  }

  protected podeSacar(valor: number): boolean {
    return valor <= this.saldo + this._limite;
  }

  public getLimite(): number {
    return this._limite;
  }

  public toJSON() {
    return {
      ...super.toJSON(),
      limite: this._limite
    };
  }
}