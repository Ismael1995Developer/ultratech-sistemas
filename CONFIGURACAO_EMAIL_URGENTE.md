# 🚨 CONFIGURAÇÃO URGENTE - Sistema de Email

## ❌ **PROBLEMA IDENTIFICADO**

O formulário de contato não está funcionando porque **faltam as variáveis de ambiente** para o envio de emails.

## ✅ **SOLUÇÃO IMEDIATA**

### **1. Criar arquivo .env.local**

Crie um arquivo chamado `.env.local` na **raiz do projeto** (mesmo nível do package.json) com o seguinte conteúdo:

```env
# Configurações de Email - Ultratech Sistemas
EMAIL_USER=ultratechsistemas@gmail.com
EMAIL_PASS=SUA_SENHA_DE_APP_AQUI
```

### **2. Gerar Senha de App do Gmail**

1. **Acesse:** https://myaccount.google.com/
2. **Vá em:** Segurança > Verificação em duas etapas
3. **Ative** a verificação em duas etapas (se não estiver ativa)
4. **Role para baixo** e clique em **"Senhas de app"**
5. **Selecione:** "Mail" como aplicativo
6. **Gere** uma nova senha de app
7. **Copie** a senha gerada (16 caracteres)
8. **Cole** no arquivo `.env.local` na variável `EMAIL_PASS`

### **3. Reiniciar o Servidor**

Após criar o arquivo `.env.local`:

```bash
# Pare o servidor (Ctrl+C) e reinicie
npm run dev
```

## 🔍 **COMO VERIFICAR SE ESTÁ FUNCIONANDO**

1. **Acesse** o formulário de contato no site
2. **Preencha** todos os campos obrigatórios
3. **Clique** em "Enviar Solicitação"
4. **Verifique** se aparece a mensagem de sucesso
5. **Confira** se o email chegou em `ultratechsistemas@gmail.com`

## 🚨 **ERROS COMUNS**

### **"Erro interno do servidor"**

- ❌ Variáveis de ambiente não configuradas
- ✅ **Solução:** Criar arquivo `.env.local`

### **"Erro de autenticação"**

- ❌ Senha de app incorreta
- ✅ **Solução:** Gerar nova senha de app

### **"Email não enviado"**

- ❌ Verificação em duas etapas desativada
- ✅ **Solução:** Ativar verificação em duas etapas

## 📋 **CHECKLIST**

- [ ] Arquivo `.env.local` criado na raiz do projeto
- [ ] `EMAIL_USER=ultratechsistemas@gmail.com` configurado
- [ ] `EMAIL_PASS=` com senha de app válida
- [ ] Verificação em duas etapas ativada no Gmail
- [ ] Servidor reiniciado após configuração
- [ ] Formulário testado e funcionando

## 🎯 **RESULTADO ESPERADO**

Após a configuração, o formulário deve:

- ✅ Enviar emails para `ultratechsistemas@gmail.com`
- ✅ Mostrar mensagem de sucesso
- ✅ Permitir responder diretamente para o cliente
- ✅ Incluir todas as informações do formulário

---

**⚠️ IMPORTANTE:** O arquivo `.env.local` contém informações sensíveis e **NUNCA** deve ser commitado no Git!
