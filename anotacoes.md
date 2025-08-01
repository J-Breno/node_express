# Node

## O que é node?

É uma plataforma open-source permite execução da linguagem javascript do lado do servidor

Middlewares (ou intermediários) são funções que ficam entre a requisição do cliente e a resposta do servidor, interceptando essa comunicação para realizar algum tipo de processamento, como:

## SOLID

é um principo

S => SRP - Single Responsability Principle(Princípio da Responsabilidade)
O => OCP - Open-Closed Principle(Princípio aberto/fechado)
L => LSP - Liskov Segregation Principle(Princípio de Substituição de Liskov)
I => ISP - Interface Segregation Principle(Princípio da Segregação de interface)
D => DIP - Dependency Inversion Principle(Princípio da inversão de Dependência)	

## UPLOAD de arquivos com biblioteca multer

### Instalação 

```
yarn add multer @types/multer
yarn add csv-parse
```

usecase são as regras de negócio da nossa aplicação

## Documentação com o SWAGGER

### Intalação do swagger-ui-express

```
yarn add swagger-ui-express
yarn add @types/swagger-ui-express
```

## DOCKER

é uma ferramenta para riação de containers
Container: Ambiente isolado ou seja, tipo uma  classe
Imagens: Instrução para criação de um container, ou seja, tipo uma instancia de uma classe

criando imagem docker: docker build -t rentx .
rodando a imagem: docker run -p 3333:3333 rentx
para executar é: docker exec -it a70d /bin/bash
docker-compose up
