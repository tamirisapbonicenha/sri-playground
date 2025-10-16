# SRI Playground

Este projeto demonstra, de forma prática, como funciona o mecanismo **Subresource Integrity (SRI)** nos navegadores.  
O SRI permite verificar se um recurso externo (como um script hospedado em outro servidor) **não foi modificado de forma indevida**.  
Se o hash do arquivo não corresponder ao valor declarado, o navegador **bloqueia a execução do script**.

Para saber mais acesse esse [link](https://developer.mozilla.org/en-US/docs/Web/Security/Subresource_Integrity).

---

## Estrutura do projeto

Esse projeto está dividido em duas aplicações distintas, sendo uma para o servidor que hospeda o script e outra para a aplicação cliente que consome o recurso e o executa.

```
sri-test/
├─ server-script/ # Servidor para hospedar o script
│ ├─ script.js
│ ├─ index.js
│ └─ package.json
└─ client/ # Servidor que consome o script
├─ index.html
├─ index.js
└─ package.json
```

---

## Executar localmente

### Requisitos

Node Version >= 20

#### 1. Clone o projeto

```bash
git clone https://github.com/seu-usuario/sri-playground.git
cd sri-playground
```

#### 2. Instale as dependências

Para o servidor:

```bash
cd server-script
npm install
```

Para o cliente:

```bash
cd ../client
npm install
```

### Rodar os servidores

Em dois terminais diferentes:

Terminal 1 — Servidor do script

```bash
cd server-script
node index.js
```

Acesse: http://localhost:4000/script.js

---

Terminal 2 — Cliente

```bash
cd client-site
node index.js
```

Acesse: http://localhost:3002

## Gerar o hash de integridade (SRI)

Na pasta `server-script`, execute o comando a seguir no terminal:

```bash
openssl dgst -sha384 -binary script.js | openssl base64 -A
```

Copie o resultado e adicione no atributo `integrity` do seu `index.html` da aplicação `client`:

```bash
<script
  src="http://localhost:4000/script.js"
  integrity="sha384-SEU_HASH_AQUI"
  crossorigin="anonymous"
></script>
```

## Simulando o comportamento

Acesse http://localhost:3002

No console do navegador observe a mensagem:
`Script original carregado`

O fundo do documento deve estar verde também.

Edite o arquivo `script.js` e altere seu conteúdo para algo como:

```bash
console.log('Script original alterado');
document.body.style.background = 'red';
```

Não atualize o hash no HTML.

Recarregue a página do cliente. Agora, o navegador exibirá no console:

```bash
Failed to find a valid digest in the 'integrity' attribute for resource 'http://localhost:4000/script.js'
The resource has been blocked.
```

E o fundo do documento deve estar na cor branca.

## Entendendo o que acontece

1.O navegador faz o download do recurso externo `(script.js)`

2.Calcula o hash `SHA-384` do conteúdo

3.Compara com o valor informado em integrity

4.Se os hashes não coincidirem, o script é bloqueado (não executado)

_Obs: Mesmo bloqueado, o arquivo ainda aparece na aba “Network” do console do navegador, pois o navegador precisa baixá-lo para validar o hash._
