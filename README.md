# Humi Consulting — Site institucional

Site da **Humi Consulting**, consultoria de bem-estar corporativo e estratégia organizacional.

## Conteúdo

- **Home** — O Impacto, problema (burnout/desengajamento), solução, metodologia Humi Index, soluções B2B, contato e sede (Guarulhos, SP).
- **Pesquisa de clima** (`pesquisa-clima.html`) — Formulário com login mockado (usuário: `clima`, senha: `humi2024`) e variáveis demográficas (gênero, estado civil, setor, tempo de empresa, idade, filhos, formação, função, turno). Respostas salvas no `localStorage`.
- **Admin** (`admin.html`) — Acesso restrito (usuário: `admin`, senha: `humi2024`). Visualização de todos os registros da pesquisa e geração de insights (análise automática ou IA via Hugging Face Router).

## Tecnologias

- HTML, CSS, JavaScript
- Design: Slate Blue, Cloud White, Golden Ochre; tipografia Plus Jakarta Sans
- Armazenamento local (localStorage/sessionStorage); sem backend

## Como rodar

Abra `index.html` no navegador ou use um servidor local:

```bash
python -m http.server 8080
```

Acesse: http://localhost:8080

## Logo

Coloque o arquivo do logotipo em `assets/logo.png` para exibição no header e footer.

---

© 2024 Humi Consulting
