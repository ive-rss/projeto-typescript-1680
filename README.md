# 💳 Sistema Bancário Simplificado (TypeScript + POO)

![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)
![POO](https://img.shields.io/badge/Paradigma-POO-green)
![Status](https://img.shields.io/badge/status-estudo-yellow)

---

## 📌 Descrição

Este projeto implementa a lógica de um sistema bancário simplificado com foco em **Programação Orientada a Objetos (POO)** utilizando TypeScript.

O objetivo é modelar um domínio bancário com regras bem definidas, garantindo **segurança nas operações e integridade dos dados**.

---

## ✨ Funcionalidades

* Cadastro de clientes
* Criação de contas bancárias
* Depósitos e saques com validação
* Transferências entre contas
* Transferência via PIX utilizando chaves
* Conta corrente com limite (cheque especial)
* Conta poupança com rendimento de juros
* Extrato com histórico de transações
* Serialização de dados

---

## 🧠 Conceitos de POO aplicados

* Encapsulamento
* Herança
* Polimorfismo
* Composição
* Imutabilidade
* Métodos estáticos (Factory)

---

## 🏗️ Decisões de Design

### 🔒 Encapsulamento

O saldo da conta é **private (`_saldo`)** e não possui setter público.

👉 Ele só pode ser alterado por:

* `depositar`
* `sacar`
* `transferir`

Isso garante integridade total das operações. 

---

### 🧩 Convenção de propriedades privadas

Todas as propriedades privadas utilizam o prefixo `_`, como:

* `_saldo`
* `_transacoes`
* `_limite`
* `_taxaJuros`
* `_contas`
* `_chavesPix`

👉 Isso facilita leitura e manutenção do código.

---

### 🧱 Classe abstrata Conta

Centraliza regras comuns e define contrato para subclasses:

* `ContaCorrente`
* `ContaPoupanca`

---

### 🔄 Polimorfismo na regra de saque

Cada tipo de conta implementa sua própria regra através de:

```ts
protected podeSacar(valor: number): boolean
```

---

### 💳 Conta Corrente

Permite saque além do saldo utilizando limite:

```ts
valor <= saldo + limite
```

---

### 💰 Conta Poupança

* Não permite saldo negativo
* Possui método `renderJuros()`

O rendimento é aplicado diretamente ao saldo através de um método interno (`adicionarSaldo`) e registrado como **uma única transação**, garantindo consistência no extrato. 


---

### 📦 Composição

A `Conta` é composta por `Transacao`:

```txt
Conta 1 ◼─── * Transacao
```

---

### 🧾 Transação imutável

* Construtor privado
* Criada apenas por métodos estáticos
* Não pode ser alterada após criação 

---

### ⚡ Sistema de PIX

A classe `RegistroPix` atua como um registro central:

* Mapeia chave → conta
* Permite transferências desacopladas 

---

### 🧪 Demonstração no index

O `index.ts` funciona como um **log completo do sistema**, incluindo:

* criação de clientes
* operações bancárias
* logs de execução
* extrato formatado

---

### 🛠️ Funções auxiliares no index

Funções como:

* `formatarData`
* `traduzirTipo`
* `exibirExtrato`

foram mantidas no `index.ts` para simplificação do projeto. 

---

## 📁 Estrutura do Projeto

```txt
src/
├── Cliente.ts
├── Conta.ts
├── ContaCorrente.ts
├── ContaPoupanca.ts
├── RegistroPix.ts
├── Transacao.ts
├── TipoTransacao.ts
└── index.ts
```

---

## ▶️ Como executar

### Instalar dependências

```bash
npm install
```

### Executar o projeto

```bash
npm start
```

---

## 🎯 Objetivo

Projeto desenvolvido para fins educacionais com foco em:

* Prática de POO
* Modelagem de domínio
* Boas práticas de código

---

## 🧩 Diagrama UML

> Representação das classes, atributos, métodos e relacionamentos do sistema

![UML](./docs/sistema-bancario.svg)
