import { TipoTransacao } from "./TipoTransacao.ts";

export class Transacao {
  public readonly id: string;
  public readonly tipo: TipoTransacao;
  public readonly valor: number;
  public readonly data: Date;
  public readonly descricao?: string;

  private constructor(tipo: TipoTransacao, valor: number, descricao?: string) {
    this.id = crypto.randomUUID();
    this.tipo = tipo;
    this.valor = valor;
    this.data = new Date();
    this.descricao = descricao || "";
  }

  static criarDeposito(valor: number): Transacao {
    return new Transacao(TipoTransacao.DEPOSITO, valor);
  }

  static criarSaque(valor: number): Transacao {
    return new Transacao(TipoTransacao.SAQUE, valor);
  }

  static criarTransferencia(valor: number) {
    return {
      debito: new Transacao(TipoTransacao.TRANSFERENCIA_DEBITO, valor),
      credito: new Transacao(TipoTransacao.TRANSFERENCIA_CREDITO, valor),
    };
  }

  static criarJuros(valor: number): Transacao {
    return new Transacao(TipoTransacao.DEPOSITO, valor, "Rendimento de juros");
  }

  public toJSON() {
    return {
      id: this.id,
      tipo: this.tipo,
      valor: this.valor,
      data: this.data,
    };
  }
}
