# Site institucional — Ferraz Arquitetura

[![ci](https://github.com/progmatios23/demo-site-institucional/actions/workflows/ci.yml/badge.svg)](https://github.com/progmatios23/demo-site-institucional/actions/workflows/ci.yml)

Site de posicionamento para escritório de arquitetura. O visitante entende em
30 segundos o tipo de obra, o método e o que esperar antes de mandar mensagem.

**Demo:** https://progmatios23.github.io/demo-site-institucional/

## O que está pronto
- layout editorial, responsivo, com tipografia serifada e paleta quente
- tema claro/escuro persistido em `localStorage` com `aria-pressed`
- menu mobile acessível, foco visível e `prefers-reduced-motion`
- seções de projetos, processo em 4 etapas, escritório com números e contato
- formulário com validação sem backend

## Stack
HTML5, CSS3 (grid, `color-mix`, variáveis) e JavaScript puro.

## Rodar
```bash
python3 -m http.server 8080
```

## Decisões
- **Conteúdo antes de imagem.** As capas são composições CSS; nenhum banco de imagem ou peso extra.
- **Processo com prazo.** Cada etapa diz o que entrega e quanto leva.
- **Tema escuro de verdade.** Contraste conferido, não é só inverter cores. Respeita `prefers-reduced-motion`.

MIT.
