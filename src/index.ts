import { Cliente } from "./Cliente.ts";
import { ContaCorrente } from "./ContaCorrente.ts";
import { ContaPoupanca } from "./ContaPoupanca.ts";
import { TipoTransacao } from "./TipoTransacao.ts";

function log(mensagem: string) {
  console.log(`[LOG] ${mensagem}`);
}

function separador() {
  console.log("\n--------------------------------------------------\n");
}

function formatarData(data: Date = new Date()): string {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  })
    .format(data)
    .replace(",", "");
}

function traduzirTipo(tipo: TipoTransacao): string {
  const mapa: Record<TipoTransacao, string> = {
    [TipoTransacao.DEPOSITO]: "Depósito",
    [TipoTransacao.SAQUE]: "Saque",
    [TipoTransacao.TRANSFERENCIA_DEBITO]: "Transferência enviada",
    [TipoTransacao.TRANSFERENCIA_CREDITO]: "Transferência recebida",
  };

  return mapa[tipo] ?? "Transação";
}

function exibirExtrato(
  nomeCliente: string,
  numeroConta: string,
  transacoes: readonly any[],
) {
  console.log(`\nExtrato da conta ${numeroConta} (Titular: ${nomeCliente})`);

  transacoes.forEach((t) => {
    const dataFormatada = formatarData(new Date(t.data));
    const tipoFormatado = traduzirTipo(t.tipo).padEnd(25, " ");
    const valor =
      t.tipo.includes("DEBITO") || t.tipo === "SAQUE"
        ? `-R$${t.valor.toFixed(2)}`
        : `+R$${t.valor.toFixed(2)}`;

    console.log(`${dataFormatada} | ${tipoFormatado} | ${valor}`);
  });
}

try {
  separador();
  log("INICIANDO SISTEMA BANCÁRIO");

  // =========================================
  log("Cadastrando clientes...");

  const cliente1 = new Cliente("Maria");
  const cliente2 = new Cliente("João");

  log(`Cliente cadastrado: ${cliente1.nome} (ID: ${cliente1.id})`);
  log(`Cliente cadastrado: ${cliente2.nome} (ID: ${cliente2.id})`);

  separador();

  // =========================================
  log("Abrindo contas...");

  const contaCorrente = new ContaCorrente("001", 500);
  const contaPoupanca = new ContaPoupanca("002", 0.01);

  cliente1.adicionarConta(contaCorrente);
  cliente2.adicionarConta(contaPoupanca);

  log(`${cliente1.nome} abriu a Conta Corrente nº ${contaCorrente.numero}`);
  log(`${cliente2.nome} abriu a Conta Poupança nº ${contaPoupanca.numero}`);

  separador();

  // =========================================
  log("Iniciando depósito...");

  log(
    `${cliente1.nome} está depositando R$1000.00 na conta ${contaCorrente.numero}`,
  );
  contaCorrente.depositar(1000);
  log(
    `Depósito concluído. Saldo atual: R$${contaCorrente.saldo.toFixed(2)}`,
  );

  separador();

  // =========================================
  log("Iniciando saque...");

  log(`${cliente1.nome} está sacando R$200.00`);
  contaCorrente.sacar(200);
  log(`Saque concluído. Saldo atual: R$${contaCorrente.saldo.toFixed(2)}`);

  separador();

  // =========================================
  log("Testando saque inválido...");

  try {
    log(`${cliente1.nome} tenta sacar R$2000.00`);
    contaCorrente.sacar(2000);
  } catch (erro: any) {
    log(`Falha na operação: ${erro.message}`);
  }

  separador();

  // =========================================
  log("Utilizando cheque especial...");

  log(`${cliente1.nome} está sacando R$1200.00 (usando limite)`);
  contaCorrente.sacar(1200);
  log(
    `Operação concluída. Saldo atual: R$${contaCorrente.saldo.toFixed(2)}`,
  );

  separador();

  // =========================================
  log("Preparando transferência entre contas...");

  contaCorrente.depositar(1000);
  log(`Saldo recomposto: R$${contaCorrente.saldo.toFixed(2)}`);

  log(`${cliente1.nome} está transferindo R$300.00 para ${cliente2.nome}`);
  contaCorrente.transferir(300, contaPoupanca);

  log("Transferência concluída");
  log(`Saldo ${cliente1.nome}: R$${contaCorrente.saldo.toFixed(2)}`);
  log(`Saldo ${cliente2.nome}: R$${contaPoupanca.saldo.toFixed(2)}`);

  separador();

  // =========================================
  log("Registrando chaves PIX...");

  const chaveCliente1 = "maria@email.com";
  const chaveCliente2 = "12345678900";

  cliente1.registrarChavePix(chaveCliente1, contaCorrente);
  cliente2.registrarChavePix(chaveCliente2, contaPoupanca);

  log(`${cliente1.nome} registrou chave PIX: ${chaveCliente1}`);
  log(`${cliente2.nome} registrou chave PIX: ${chaveCliente2}`);

  separador();

  // =========================================
  log("Iniciando transferência via PIX...");

  log(`${cliente1.nome} está enviando R$200.00 via PIX para chave 12345678900`);
  cliente1.transferirViaPix(200, chaveCliente2, contaCorrente);

  log("PIX concluído com sucesso");
  log(`Saldo ${cliente1.nome}: R$${contaCorrente.saldo.toFixed(2)}`);
  log(`Saldo ${cliente2.nome}: R$${contaPoupanca.saldo.toFixed(2)}`);

  separador();

  // =========================================
  log("Aplicando rendimentos da poupança...");

  contaPoupanca.renderJuros();
  
  log(`Novo saldo poupança: R$${contaPoupanca.saldo.toFixed(2)}`);

  separador();

  // =========================================
  log("Exibindo extratos...");

  exibirExtrato(
    cliente1.nome,
    contaCorrente.numero,
    contaCorrente.extrato,
  );

  exibirExtrato(
    cliente2.nome,
    contaPoupanca.numero,
    contaPoupanca.extrato,
  );

  separador();

  // =========================================
  log("Serializando dados finais...");

  console.log("Cliente 1:");
  console.log(JSON.stringify(cliente1, null, 2));

  console.log("\nCliente 2:");
  console.log(JSON.stringify(cliente2, null, 2));

  separador();

  log("FIM DA EXECUÇÃO");
} catch (erro: any) {
  console.error("[ERRO CRÍTICO]", erro.message);
}
