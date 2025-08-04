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
descobrir ip: docker inspect --format='{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}' rentx
## TypeORm 

```
yarn add typeorm reflect-metadata
yarn add pg
```
criando migrations:  yarn typeorm migration:create src/database/migrations/CreateCategories
isso tem que ser dentro do container:
yarn typeorm migration:run

Lembrando, o banco de dados tem que se contectar com o host do wsl, já a api, não precisa .
yarn add tsyringe

## Instalação Bcrypt

```
yarn add bcrypt
yarn add @types/bcrypt
```
## Instalação jsonwebtoken

```
yarn add jsonwebtoken
yarn add @types/jsonwebtoken
```

## Instalação errors

```
 yarn add express-async-errors
```

## Testes e regras de negócio

Testes unitário - useCase; testa regra de negócio, casos de sucesso, cassos de erros;

Testes de integração - Testar a aplicação inteira, desde quando a rota é chamado, até o retorno da requisição.
A conexção com o banco de dados, cria um banco de teste, não é no banco real;
Chama serviços internos;
-> routes -> controllers -> useCases -> repository
<- repository -< useCase -< controllers -< routes

TDD - Desenvolvimento desenvolvido por teste. Começa pelo teste e depois desenvolve.
