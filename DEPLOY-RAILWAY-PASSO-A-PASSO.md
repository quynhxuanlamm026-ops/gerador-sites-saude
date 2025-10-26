# 🚀 Deploy no Railway.app - Guia Completo Passo a Passo

## 📋 Pré-requisitos

- Conta no GitHub (gratuita)
- Conta no Railway.app (gratuita, $5 de crédito)

---

## 🎯 Método 1: Deploy via GitHub (Recomendado - Mais Fácil)

### Passo 1: Criar repositório no GitHub

1. Acesse [github.com/new](https://github.com/new)
2. Nome do repositório: `gerador-sites-saude`
3. Deixe como **Private** (recomendado)
4. **NÃO** marque "Initialize this repository with a README"
5. Clique em **"Create repository"**

### Passo 2: Fazer upload do projeto para o GitHub

No terminal, execute os seguintes comandos (substitua `SEU-USUARIO` pelo seu usuário do GitHub):

```bash
cd gerador-sites-saude
git remote add origin https://github.com/SEU-USUARIO/gerador-sites-saude.git
git branch -M main
git push -u origin main
```

**Nota:** Você precisará fazer login no GitHub quando solicitado.

### Passo 3: Criar projeto no Railway

1. Acesse [railway.app](https://railway.app)
2. Clique em **"Login"** e faça login com sua conta do GitHub
3. Clique em **"New Project"**
4. Selecione **"Deploy from GitHub repo"**
5. Selecione o repositório `gerador-sites-saude`
6. Railway começará o deploy automaticamente! 🎉

### Passo 4: Adicionar banco de dados MySQL

1. No dashboard do projeto, clique em **"+ New"**
2. Selecione **"Database"** → **"Add MySQL"**
3. Railway criará automaticamente um banco MySQL
4. Aguarde alguns segundos até o banco estar pronto (ícone verde)

### Passo 5: Configurar variáveis de ambiente

1. Clique no serviço **"gerador-sites-saude"** (não no banco)
2. Vá na aba **"Variables"**
3. Clique em **"+ New Variable"** e adicione:

```env
NODE_ENV=production
DATABASE_URL=${{MySQL.DATABASE_URL}}
BUILT_IN_FORGE_API_URL=sua-api-url-aqui
BUILT_IN_FORGE_API_KEY=sua-api-key-aqui
```

**Importante:** 
- `${{MySQL.DATABASE_URL}}` é uma referência automática ao banco que você criou
- Se você não tem as credenciais do Forge API, pode deixar em branco por enquanto (mas o upload de ZIPs não funcionará)

4. Clique em **"Add"** para cada variável

### Passo 6: Aplicar migrações do banco de dados

1. No dashboard do Railway, clique no serviço **"gerador-sites-saude"**
2. Vá na aba **"Settings"**
3. Role até **"Custom Start Command"**
4. Adicione: `pnpm db:push && pnpm start`
5. Clique em **"Deploy"** para reiniciar com o novo comando

**Alternativa:** Execute as migrações manualmente:
1. Clique em **"Settings"** → **"Connect"**
2. Copie o comando de conexão
3. Execute localmente: `pnpm db:push`

### Passo 7: Acessar sua aplicação

1. No dashboard, clique no serviço **"gerador-sites-saude"**
2. Vá na aba **"Settings"**
3. Role até **"Networking"**
4. Clique em **"Generate Domain"**
5. Railway gerará uma URL pública (ex: `gerador-sites-saude-production.up.railway.app`)
6. Clique na URL para acessar sua aplicação! 🎉

---

## 🎯 Método 2: Deploy via Upload de Arquivo ZIP

Se você não quiser usar GitHub, pode fazer upload direto:

### Passo 1: Preparar o projeto

1. Baixe o arquivo `gerador-sites-saude-preparado.zip`
2. Extraia em uma pasta local
3. Abra o terminal na pasta extraída

### Passo 2: Criar repositório Git local

```bash
git init
git add .
git commit -m "Initial commit"
```

### Passo 3: Criar projeto no Railway

1. Acesse [railway.app](https://railway.app) e faça login
2. Clique em **"New Project"**
3. Selecione **"Empty Project"**
4. Clique em **"+ New"** → **"GitHub Repo"**
5. Clique em **"Deploy from GitHub repo"**
6. Siga os passos do Método 1 a partir do Passo 4

---

## 🗄️ Configuração do Banco de Dados

### Opção A: Usar o MySQL do Railway (Recomendado)

Já está configurado! Basta usar `${{MySQL.DATABASE_URL}}` nas variáveis de ambiente.

### Opção B: Usar banco de dados externo

Se preferir usar um banco externo (PlanetScale, Aiven, etc.):

1. Crie o banco de dados na plataforma escolhida
2. Copie a `DATABASE_URL` fornecida
3. Cole nas variáveis de ambiente do Railway

**Formato da DATABASE_URL:**
```
mysql://usuario:senha@host:porta/database
```

---

## 🔐 Variáveis de Ambiente Explicadas

| Variável | Obrigatória | Descrição |
|----------|-------------|-----------|
| `NODE_ENV` | ✅ Sim | Sempre `production` |
| `DATABASE_URL` | ✅ Sim | Conexão com MySQL |
| `BUILT_IN_FORGE_API_URL` | ⚠️ Opcional | URL da API de storage (para salvar ZIPs) |
| `BUILT_IN_FORGE_API_KEY` | ⚠️ Opcional | Chave da API de storage |
| `PORT` | ❌ Não | Railway define automaticamente |

**Nota:** Se você não configurar as variáveis do Forge API, o sistema funcionará, mas não conseguirá salvar os ZIPs gerados. Você pode adicionar isso depois.

---

## 🔧 Comandos Importantes

### Ver logs em tempo real

1. No dashboard do Railway, clique no serviço
2. Vá na aba **"Deployments"**
3. Clique no deployment ativo
4. Veja os logs em tempo real

### Reiniciar o serviço

1. Clique no serviço
2. Vá em **"Settings"**
3. Role até o final
4. Clique em **"Restart"**

### Atualizar o projeto

Basta fazer push no GitHub:

```bash
git add .
git commit -m "Atualização"
git push
```

Railway fará deploy automaticamente! 🚀

---

## 🐛 Solução de Problemas

### Erro: "Application failed to respond"

**Causa:** O servidor não está iniciando corretamente.

**Solução:**
1. Verifique os logs na aba "Deployments"
2. Confirme que `DATABASE_URL` está configurada
3. Verifique se o comando de start está correto: `pnpm start`

### Erro: "Cannot connect to database"

**Causa:** Banco de dados não está acessível.

**Solução:**
1. Verifique se o banco MySQL está rodando (ícone verde)
2. Confirme que `DATABASE_URL` usa `${{MySQL.DATABASE_URL}}`
3. Tente reiniciar o serviço

### Erro: "Build failed"

**Causa:** Erro durante o build.

**Solução:**
1. Veja os logs de build
2. Confirme que `package.json` está correto
3. Verifique se todas as dependências estão instaladas

### Site carrega mas não funciona

**Causa:** Variáveis de ambiente faltando.

**Solução:**
1. Verifique todas as variáveis de ambiente
2. Confirme que `NODE_ENV=production`
3. Reinicie o serviço após adicionar variáveis

---

## 📊 Monitoramento

### Ver uso de recursos

1. No dashboard, clique no serviço
2. Vá na aba **"Metrics"**
3. Veja CPU, memória e rede em tempo real

### Ver histórico de deploys

1. Vá na aba **"Deployments"**
2. Veja todos os deploys anteriores
3. Clique em qualquer deploy para ver detalhes

---

## 💰 Custos

Railway oferece:
- **$5 de crédito grátis por mês**
- Suficiente para ~500 horas de execução
- Banco de dados MySQL incluído

**Estimativa para seu projeto:**
- Servidor web: ~$5/mês (24/7)
- Banco MySQL: Incluído no plano
- **Total: Gratuito com o crédito mensal!**

Se ultrapassar, Railway cobra apenas o que você usar além do crédito.

---

## 🎨 Configurar Domínio Personalizado

1. No serviço, vá em **"Settings"**
2. Role até **"Networking"**
3. Clique em **"Custom Domain"**
4. Digite seu domínio (ex: `meusite.com`)
5. Configure os registros DNS conforme instruído
6. Aguarde propagação (até 24h)

---

## ✅ Checklist de Deploy

- [ ] Criar repositório no GitHub
- [ ] Fazer push do código
- [ ] Criar projeto no Railway
- [ ] Conectar repositório GitHub
- [ ] Adicionar banco de dados MySQL
- [ ] Configurar variáveis de ambiente
- [ ] Aplicar migrações do banco (`pnpm db:push`)
- [ ] Gerar domínio público
- [ ] Testar a aplicação
- [ ] Configurar domínio personalizado (opcional)

---

## 🎉 Pronto!

Seu projeto está no ar! Acesse a URL gerada pelo Railway e comece a gerar sites.

**Tempo total de setup:** 5-10 minutos ⚡

**Dúvidas?** Veja os logs no Railway ou consulte a [documentação oficial](https://docs.railway.app).

---

## 📞 Links Úteis

- [Railway Dashboard](https://railway.app/dashboard)
- [Documentação Railway](https://docs.railway.app)
- [Status do Railway](https://status.railway.app)
- [Comunidade Railway](https://discord.gg/railway)

