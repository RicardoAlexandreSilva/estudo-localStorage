.CRUD com LocalStorage

Este repositório tem como objetivo estudar conceitos básicos de **armazenamento local no navegador (localStorage)** e praticar o padrão **CRUD (Create, Read, Update, Delete)** em **JavaScript**.

. Objetivo
A ideia principal é aprender como salvar, ler, atualizar e apagar informações diretamente no navegador, sem a necessidade de um banco de dados externo.  
Também é explorado o conceito de **BFF (Backend For Frontend)**, simulando a manipulação de dados não sensíveis no lado do cliente.

.Funcionalidades
O código implementa funções utilitárias para:
- **Criar chave** no `localStorage` com objeto em JSON.
- **Ler chave** ou ler objeto por posição.
- **Atualizar** dados de um usuário por posição no array.
- **Apagar** uma chave inteira ou apagar elemento específico por posição.
- **Visualizar** o conteúdo armazenado.

 .Conceitos estudados
- `localStorage.setItem()` → salvar dados.
- `localStorage.getItem()` → recuperar dados.
- `localStorage.removeItem()` → excluir dados.
- Conversão de objetos para JSON (`JSON.stringify`) e leitura de volta (`JSON.parse`).
- Uso de **tipagem com JSDoc** (`@typedef`) para documentar objetos.
- Simulação de um pequeno **banco de dados em memória**.

.Tecnologias
- **JavaScript** (Vanilla JS)
- **localStorage** (API do navegador)

.Observação
Este projeto é apenas para **aprendizado**, testando conceitos de armazenamento local e organização de código no front-end.  
Não deve ser usado para dados sensíveis, já que `localStorage` não possui criptografia.
