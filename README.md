# Rio Web Studio

Site portfólio do Rio Web Studio: sites para pequenos negócios do Rio de Janeiro.
HTML, CSS e JavaScript puros, sem framework e sem etapa de build.

## Estrutura

```
index.html                 página principal (uma página só)
css/style.css              estilos
js/main.js                 menu do celular, animações, formulário → WhatsApp
assets/favicon.svg         ícone da aba
projetos/
  comum/                   faixa "projeto conceito" usada pelas 3 demos
  barbearia/index.html     Navalha Carioca (conceito)
  academia/index.html      Pulso Fit (conceito)
  restaurante/index.html   Tempero da Vila (conceito)
```

## Ver no seu computador

Abra o `index.html` direto no navegador, ou rode um servidor local na pasta do projeto:

```bash
python3 -m http.server 8000
```

Depois acesse http://localhost:8000

## Publicar de graça no GitHub Pages

1. Crie uma conta em https://github.com, se ainda não tiver.
2. Crie um repositório novo e público. Dica: se o nome for `SEU-USUARIO.github.io`, o site fica no endereço `https://SEU-USUARIO.github.io`.
3. Envie todos os arquivos desta pasta para o repositório. Pelo site do GitHub dá para arrastar e soltar em **Add file → Upload files**.
4. No repositório, vá em **Settings → Pages**.
5. Em **Build and deployment**, escolha **Deploy from a branch**, a branch `main` e a pasta `/ (root)`. Clique em **Save**.
6. Em um ou dois minutos o link aparece no topo da mesma página.

Para usar um domínio próprio (como `riowebstudio.com.br`), configure-o em **Settings → Pages → Custom domain**.

## Onde mudar as coisas

- **WhatsApp**: o número fica em `js/main.js` (constante `WHATSAPP`) e em `projetos/comum/conceito.js`. Os links do HTML também têm o número, para funcionarem mesmo sem JavaScript.
- **Textos**: estão todos no `index.html`, separados por comentários (`INÍCIO`, `SERVIÇOS`, `PROJETOS`...).
- **Cor de destaque**: troque `--accent` no começo do `css/style.css`. O laranja é só para o que se clica (botões e links).
- **Imagem do celular no topo**: `assets/demo-barbearia.jpg`, um print da demo da barbearia.
- **Prévia do link no WhatsApp/Instagram**: `assets/og-image.jpg` (1200×630). Depois de publicar, troque no `index.html` o `og:image` pelo endereço completo (ex.: `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/assets/og-image.jpg`). O WhatsApp não mostra a imagem com endereço relativo.
