# Publicar no GitHub (conta logada)

## 1. Criar o repositório no navegador

Abra o link abaixo **com você já logado no GitHub**:

**https://github.com/new?name=humi-consulting&description=Site+institucional+Humi+Consulting%2C+pesquisa+de+clima+e+%C3%A1rea+admin**

- O nome do repositório já virá preenchido: **humi-consulting**
- Escolha **Público**
- **Não** marque "Add a README" (o projeto já tem um)
- Clique em **Create repository**

## 2. Enviar o código (PowerShell)

Na pasta do projeto, rode (troque `SEU_USUARIO` pelo seu usuário do GitHub):

```powershell
cd "c:\Users\PS12130662\Desktop\SiteInstitucional"
git remote add origin https://github.com/SEU_USUARIO/humi-consulting.git
git branch -M main
git push -u origin main
```

Se o Git pedir login, use seu usuário do GitHub e um **Personal Access Token** como senha (em [github.com/settings/tokens](https://github.com/settings/tokens) crie um token com permissão `repo`).

---

Pronto. O repositório estará em: `https://github.com/SEU_USUARIO/humi-consulting`
