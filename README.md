# TGF Arte e Gravações — Site de Encomendas

Site estático em HTML, CSS e JavaScript (ES Modules) para apresentar as placas em relevo 3D, brasões militares e peças comemorativas da **TGF Arte e Gravações** (`@thiagofonsecabr`).

## Estrutura do projeto

- `index.html` — Página principal com vitrine em vídeo, linhas de trabalho, galeria com lightbox e montador guiado de orçamento.
- `css/` — Tokens visuais (`tokens.css`), base (`base.css`) e layout (`styles.css`).
- `js/config.js` — Arquivo centralizado com contatos, WhatsApp, observações de preço e lista da galeria.
- `js/main.js` — Lógica da galeria, lightbox, vídeos e geração do pedido formatado.
- `assets/` — Fotos e vídeos otimizados para web.
- `levantamento.md` — Questionário comercial para o Thiago responder e completar o catálogo.
- `modelos/` — Vídeos originais pesados enviados por WhatsApp (ignorados pelo Git no `.gitignore`).

## Como testar localmente

No PowerShell, dentro de `C:\Placas`:

```powershell
.\start.ps1
```

Ou diretamente com Python:

```powershell
python -m http.server 8090 --directory C:\Placas
```

Depois abra `http://localhost:8090` no navegador. *(Evite abrir `index.html` dando duplo clique via `file://`, porque módulos JavaScript exigem servidor HTTP local.)*

## Como atualizar quando o Thiago responder o levantamento

Abra [js/config.js](file:///c:/Placas/js/config.js) e edite:

1. **`whatsappNumber`**: preencha apenas com dígitos (`'55DDNNNNNNNNN'`) para o botão enviar direto para o WhatsApp dele.
2. **`PRICING_NOTES`**: se quiser divulgar valores base (ex.: *"A partir de R$ 290"*), substitua os textos padrão.
3. **`SHOWCASE_ITEMS`**: adicione os novos vídeos e fotos de peças dentro de `assets/videos/` e `assets/images/` e registre cada item na lista.

## Como subir no GitHub e colocar no ar (GitHub Pages gratuito)

1. Crie um repositório vazio no GitHub (por exemplo, `tgf-placas`).
2. Rode no terminal dentro de `C:\Placas`:

```powershell
git remote add origin https://github.com/SEU_USUARIO/tgf-placas.git
git push -u origin main
```

3. No GitHub, acesse **Settings → Pages**, selecione **Deploy from a branch**, escolha a branch `main` e a pasta `/ (root)` e salve. Em cerca de 1 minuto o site ficará online em `https://SEU_USUARIO.github.io/tgf-placas/`.
