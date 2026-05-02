import { Transacao } from "./Transacao.ts";

export abstract class Conta {
  private _saldo: number = 0;
  private _transacoes: Transacao[] = [];

  public readonly numero: string;

  constructor(numero: string) {
    this.numero = numero;
  }

  public get saldo(): number {
    return this._saldo;
  }

  public get extrato(): readonly Transacao[] {
    return this._transacoes;
  }

  protected registrarTransacao(transacao: Transacao) {
    this._transacoes.push(transacao);
  }

  protected adicionarSaldo(valor: number) {
    this._saldo += valor;
  }

  public depositar(valor: number): void {
    if (valor <= 0) throw new Error("Valor inválido");

    const t = Transacao.criarDeposito(valor);

    this.adicionarSaldo(valor);
    this.registrarTransacao(t);
  }

  public sacar(valor: number): void {
    if (valor <= 0) throw new Error("Valor inválido");

    if (!this.podeSacar(valor)) {
      throw new Error("Saldo insuficiente");
    }

    const t = Transacao.criarSaque(valor);

    this._saldo -= valor;
    this.registrarTransacao(t);
  }

  protected abstract podeSacar(valor: number): boolean;

  public transferir(valor: number, destino: Conta): void {
    if (this === destino) {
      throw new Error("Mesma conta");
    }

    if (valor <= 0) throw new Error("Valor inválido");

    if (!this.podeSacar(valor)) {
      throw new Error("Saldo insuficiente");
    }

    const { debito, credito } = Transacao.criarTransferencia(valor);

    this._saldo -= valor;
    destino._saldo += valor;

    this.registrarTransacao(debito);
    destino.registrarTransacao(credito);
  }

  public toJSON() {
    return {
      numero: this.numero,
      saldo: this.saldo,
      extrato: this._transacoes.map(t => t.toJSON())
    };
  }
}