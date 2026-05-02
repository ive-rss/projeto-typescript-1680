import type { Conta } from "./Conta.ts";
import { RegistroPix } from "./RegistroPix.ts";

export class Cliente {
  private _contas: Conta[] = [];
  private _chavesPix: Set<string> = new Set();

  public readonly id: string;
  public nome: string;

  constructor(nome: string) {
    this.id = crypto.randomUUID();
    this.nome = nome;
  }

  public adicionarConta(conta: Conta) {
    this._contas.push(conta);
  }

  public registrarChavePix(chave: string, conta: Conta) {
    if (!this._contas.includes(conta)) {
      throw new Error("Conta não pertence ao cliente");
    }

    RegistroPix.registrar(chave, conta);
    this._chavesPix.add(chave);
  }

  public transferirViaPix(
    valor: number,
    chaveDestino: string,
    contaOrigem: Conta
  ) {
    if (!this._contas.includes(contaOrigem)) {
      throw new Error("Conta inválida");
    }

    const destino = RegistroPix.obterConta(chaveDestino);

    contaOrigem.transferir(valor, destino);
  }

  toJSON() {
    return {
      id: this.id,
      nome: this.nome,
      contas: this._contas.map(c => c.toJSON()),
      chavesPix: Array.from(this._chavesPix)
    };
  }
}
