import type { Conta } from "./Conta.ts";

export class RegistroPix {
  private static _chaves = new Map<string, Conta>();

  static registrar(chave: string, conta: Conta) {
    if (this._chaves.has(chave)) {
      throw new Error("Chave já cadastrada");
    }

    this._chaves.set(chave, conta);
  }

  static obterConta(chave: string): Conta {
    const conta = this._chaves.get(chave);

    if (!conta) {
      throw new Error("Chave PIX não encontrada");
    }

    return conta;
  }
}