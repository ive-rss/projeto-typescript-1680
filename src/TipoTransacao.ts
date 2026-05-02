export const TipoTransacao = {
  DEPOSITO: "DEPOSITO",
  SAQUE: "SAQUE",
  TRANSFERENCIA_DEBITO: "TRANSFERENCIA_DEBITO",
  TRANSFERENCIA_CREDITO: "TRANSFERENCIA_CREDITO"
}

export type TipoTransacao = typeof TipoTransacao[keyof typeof TipoTransacao];