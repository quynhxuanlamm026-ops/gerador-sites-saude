# 🚀 Guia de Deploy na Vercel - Gerador de Sites de Saúde

## ⚠️ Importante

Este projeto tem uma estrutura complexa com frontend (React) e backend (Express/Node.js) que **não é totalmente compatível com o modelo serverless da Vercel**. A Vercel é otimizada para aplicações Next.js e sites estáticos.

## 🎯 Recomendações de Hospedagem

Para este projeto específico, recomendamos **fortemente** usar uma das seguintes alternativas:

### 1. **Render.com** (Recomendado ⭐)

**Por que escolher:** Suporta aplicações full-stack Node.js nativamente, com banco de dados MySQL incluído.

**Passo a passo:**

1. Acesse [render.com](https://render.com) e crie uma conta
2. Clique em "New +" → "Web Service"
3. Conecte seu repositório GitHub (ou faça upload do projeto)
4. Configure:
   - **Build Command:** `pnpm install && pnpm build`
   - **Start Command:** `pnpm start`
   - **Environment:** Node
5. Adicione as variáveis de ambiente:
   ```
   DATABASE_URL=mysql://user:password@host:port/database
   NODE_ENV=production
   PORT=3000
   ```
6. Clique em "Create Web Service"
7. Aguarde o deploy (5-10 minutos)

**Vantagens:**
- ✅ Suporte nativo para Node.js + Express
- ✅ Banco de dados MySQL gratuito
- ✅ SSL automático
- ✅ Deploy contínuo via Git
- ✅ Logs em tempo real

---

### 2. **Railway.app**

**Por que escolher:** Deploy extremamente simples, $5 de crédito grátis por mês.

**Passo a passo:**

1. Acesse [railway.app](https://railway.app)
2. Faça login com GitHub
3. Clique em "New Project" → "Deploy from GitHub repo"
4. Selecione seu repositório
5. Railway detectará automaticamente Node.js
6. Adicione as variáveis de ambiente no painel
7. Deploy automático!

**Vantagens:**
- ✅ Setup automático
- ✅ Muito rápido
- ✅ Interface simples
- ✅ Suporte a banco de dados

---

### 3. **Fly.io**

**Por que escolher:** Infraestrutura moderna, bom plano gratuito.

**Passo a passo:**

1. Instale o Fly CLI: `curl -L https://fly.io/install.sh | sh`
2. Faça login: `flyctl auth login`
3. No diretório do projeto: `flyctl launch`
4. Configure as variáveis de ambiente: `flyctl secrets set DATABASE_URL=...`
5. Deploy: `flyctl deploy`

**Vantagens:**
- ✅ Infraestrutura global
- ✅ Bom plano gratuito
- ✅ Suporte a Docker
- ✅ Alta performance

---

## 🔧 Por que a Vercel não funciona bem?

A Vercel é otimizada para:
- Sites estáticos (HTML/CSS/JS)
- Aplicações Next.js
- Serverless Functions (APIs simples)

Este projeto tem:
- ❌ Backend Express com rotas complexas
- ❌ Conexão persistente com MySQL
- ❌ Geração de arquivos ZIP em tempo real
- ❌ Estrutura de diretórios não padrão (client/server)

---

## 📦 Variáveis de Ambiente Necessárias

Para qualquer plataforma de hospedagem, você precisará configurar:

```env
# Banco de dados MySQL (obrigatório)
DATABASE_URL=mysql://user:password@host:port/database

# Ambiente
NODE_ENV=production

# Porta (opcional, a maioria das plataformas define automaticamente)
PORT=3000

# Autenticação (se necessário)
JWT_SECRET=seu-secret-aqui

# Storage S3 (para salvar os ZIPs)
BUILT_IN_FORGE_API_URL=sua-api-url
BUILT_IN_FORGE_API_KEY=sua-api-key
```

---

## 🗄️ Configuração do Banco de Dados

### Opção 1: Banco de dados incluído na plataforma

**Render.com** e **Railway** oferecem MySQL gratuito:
- No painel, adicione um banco de dados MySQL
- Copie a `DATABASE_URL` gerada automaticamente
- Cole nas variáveis de ambiente do seu web service

### Opção 2: Banco de dados externo

Use serviços como:
- **PlanetScale** (MySQL serverless, plano gratuito)
- **Aiven** (MySQL gerenciado, plano gratuito)
- **AWS RDS** (pago, mas confiável)

---

## 🚀 Após o Deploy

1. **Aplicar migrações do banco:**
   ```bash
   pnpm db:push
   ```
   (Execute no terminal da plataforma ou localmente apontando para o banco de produção)

2. **Testar a aplicação:**
   - Acesse a URL fornecida pela plataforma
   - Faça login
   - Teste a geração de um site

3. **Configurar domínio personalizado** (opcional):
   - Na plataforma de hospedagem, vá em "Settings" → "Domains"
   - Adicione seu domínio personalizado
   - Configure os registros DNS conforme instruído

---

## 📊 Comparação de Plataformas

| Plataforma | Gratuito | MySQL Incluído | Facilidade | Performance |
|------------|----------|----------------|------------|-------------|
| **Render** | ✅ Sim   | ✅ Sim         | ⭐⭐⭐⭐⭐    | ⭐⭐⭐⭐      |
| **Railway**| ✅ $5/mês| ✅ Sim         | ⭐⭐⭐⭐⭐    | ⭐⭐⭐⭐⭐     |
| **Fly.io** | ✅ Sim   | ❌ Não         | ⭐⭐⭐⭐      | ⭐⭐⭐⭐⭐     |
| **Vercel** | ✅ Sim   | ❌ Não         | ⭐⭐⭐       | ⭐⭐⭐⭐⭐     |

---

## 💡 Dicas Finais

1. **Use Render.com** se você quer a solução mais simples e completa
2. **Use Railway** se você quer velocidade máxima e interface moderna
3. **Use Fly.io** se você tem experiência com Docker e quer controle total
4. **Evite Vercel** para este projeto específico (melhor para Next.js)

---

## 📞 Problemas Comuns

### Erro: "Cannot connect to database"
- Verifique se a `DATABASE_URL` está correta
- Confirme que o banco de dados está ativo
- Teste a conexão localmente primeiro

### Erro: "Build failed"
- Certifique-se de que `pnpm` está instalado na plataforma
- Verifique se todas as dependências estão no `package.json`
- Veja os logs de build para detalhes

### Site carrega mas não funciona
- Verifique se o comando `start` está correto
- Confirme que a porta está configurada corretamente
- Veja os logs de runtime

---

## ✅ Checklist de Deploy

- [ ] Criar conta na plataforma escolhida
- [ ] Fazer upload ou conectar repositório Git
- [ ] Configurar comandos de build e start
- [ ] Adicionar todas as variáveis de ambiente
- [ ] Criar banco de dados MySQL
- [ ] Fazer o primeiro deploy
- [ ] Aplicar migrações do banco
- [ ] Testar a aplicação
- [ ] Configurar domínio personalizado (opcional)

---

**Boa sorte com seu deploy! 🚀**

