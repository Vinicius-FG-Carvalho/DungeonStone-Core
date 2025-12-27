# DungeonStone – Projeto Integrador

## 📌 Descrição do Projeto
O projeto **DungeonStone** consiste no desenvolvimento de um sistema para uma loja virtual de artigos **Geek e RPG**, com foco na aplicação de boas práticas de engenharia de software.  

Este repositório corresponde à **Etapa 6 do Projeto Integrador**, cujo objetivo é a criação de um **projeto Java base**, com separação de responsabilidades, aplicação de princípios SOLID e preparação do código para futura migração para um sistema web.

---

## 🎯 Objetivos da Etapa 6
- Criar um projeto Java no NetBeans contendo apenas regras de negócio
- Aplicar princípios de projeto SOLID, com foco no princípio da Responsabilidade Única
- Refatorar e estruturar o código para reutilização futura
- Implementar testes manuais no método `main()`
- Versionar o projeto utilizando Git e GitHub

---

## 🛠 Tecnologias Utilizadas
- Java
- NetBeans IDE
- Git
- GitHub

---

## 🧱 Estrutura do Projeto

DungeonStone-Core
└── src
└── br.com.dungeonstone
├── model
│ ├── Produto.java
│ ├── Cliente.java
│ └── Pedido.java
│
├── service
│ └── ProdutoService.java
│
├── repository
│ ├── ProdutoRepository.java
│ └── ProdutoRepositoryImpl.java
│
├── util
│ └── CalculadoraPreco.java
│
└── main
└── Main.java


---

## 📐 Princípios SOLID Aplicados

### ✔ SRP – Responsabilidade Única
Cada classe possui uma única responsabilidade, facilitando manutenção e reutilização.

### ✔ OCP – Aberto/Fechado
O código foi estruturado para permitir extensões futuras sem necessidade de alterações diretas.

### ✔ DIP – Inversão de Dependência
O serviço depende de abstrações (interfaces), reduzindo o acoplamento entre camadas.

---

## ▶ Execução do Projeto
1. Abra o projeto no NetBeans
2. Execute a classe `Main.java`
3. Verifique no console:
   - Cadastro do produto
   - Cálculo do valor total do pedido

---

## 🧪 Testes
Os testes foram realizados manualmente através do método `main()`, validando:
- Criação de objetos
- Funcionamento das regras de negócio
- Cálculo correto do valor total

---

## 🔄 Versionamento
O projeto foi versionado utilizando Git, com commits organizados e descritivos, garantindo histórico de evolução e controle de versões.

---

## 🚀 Próximas Etapas
- Implementação de testes unitários com JUnit
- Planejamento de testes manuais
- Desenvolvimento do front-end (HTML, CSS e JavaScript)
- Implementação do back-end web com Spring Framework

---

## 👨‍💻 Autor
**Vinicius Carvalho**  
Projeto desenvolvido para fins acadêmicos – Projeto Integrador

