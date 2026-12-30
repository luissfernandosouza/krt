# Kombuca Racing Team (KRT)

Site oficial da **Kombuca Racing Team (KRT)** — equipe de kart de Pouso Redondo – SC, acelerando com o Kart **#948**.

## O que está incluído

- **Capa (Hero)** com identidade visual da equipe e atalhos para Sobre e Galeria
- **Sobre a Equipe** apresentando a história da KRT em Pouso Redondo – SC
- **Galeria em Carrossel** responsiva com navegação por setas, teclado, toque e visualização em tela cheia
- **Patrocinadores & Parceiros** (Venassi Operações, Linhas Tatto, Brunaa Body Piercer e espaço para novos apoiadores)
- **Contato & Redes Sociais** com link direto para o Instagram `@kombucaracingteam` e formulário conectado ao e-mail `souza.luisf16@gmail.com`

## Como rodar localmente

```bash
npm install
npm run dev
```

O site ficará disponível em `http://localhost:3000`.

### Gerar build de produção

```bash
npm run build
```

Os arquivos finais serão gerados na pasta `dist/`.

## Formulário de contato

O formulário utiliza o serviço [FormSubmit](https://formsubmit.co/) para encaminhar as mensagens diretamente para `souza.luisf16@gmail.com`, sem necessidade de backend ou chaves de API.

> **Ativação única:** no primeiro envio realizado pelo site publicado, o FormSubmit enviará um e-mail de confirmação para `souza.luisf16@gmail.com`. Basta clicar em **Activate Form** uma única vez (verifique a caixa de spam se necessário).

## Publicando na web

Este é um site estático gerado com React + Vite + Tailwind CSS (`base: './'`). Você pode publicá-lo facilmente via GitHub em:

- **Vercel** ou **Netlify:** conecte o repositório do GitHub, comando de build `npm run build`, diretório de saída `dist`.
- **GitHub Pages:** publique o conteúdo gerado em `dist/` via GitHub Actions.
