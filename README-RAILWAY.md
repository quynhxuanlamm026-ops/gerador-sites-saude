# 🚀 Deploy Rápido no Railway

## ⚡ 3 Passos Simples

### 1️⃣ Criar repositório no GitHub
```bash
# Crie um novo repositório em github.com/new
# Depois execute:
git remote add origin https://github.com/SEU-USUARIO/gerador-sites-saude.git
git branch -M main
git push -u origin main
```

### 2️⃣ Deploy no Railway
1. Acesse [railway.app](https://railway.app)
2. Login com GitHub
3. **New Project** → **Deploy from GitHub repo**
4. Selecione `gerador-sites-saude`
5. Aguarde o deploy automático

### 3️⃣ Adicionar banco de dados
1. No projeto, clique **+ New** → **Database** → **MySQL**
2. No serviço principal, vá em **Variables**
3. Adicione: `DATABASE_URL` = `${{MySQL.DATABASE_URL}}`
4. Adicione: `NODE_ENV` = `production`
5. Gere domínio em **Settings** → **Networking** → **Generate Domain**

## ✅ Pronto!

Seu site estará no ar em **5 minutos**! 🎉

📖 **Guia completo:** Veja `DEPLOY-RAILWAY-PASSO-A-PASSO.md`

