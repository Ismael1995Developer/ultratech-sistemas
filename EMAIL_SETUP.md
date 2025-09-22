# Configuração de Email - Ultratech Sistemas

## 📧 Configuração do Sistema de Email

Para que o formulário de contato funcione corretamente, é necessário configurar as variáveis de ambiente para o envio de emails.

### 1. Criar arquivo .env.local

Crie um arquivo `.env.local` na raiz do projeto com as seguintes variáveis:

```env
# Configurações de Email
EMAIL_USER=ultratechsistemas@gmail.com
EMAIL_PASS=sua_senha_de_app_aqui
```

### 2. Gerar Senha de App do Gmail

1. Acesse [https://myaccount.google.com/](https://myaccount.google.com/)
2. Vá em **Segurança** > **Verificação em duas etapas**
3. Certifique-se de que a verificação em duas etapas está ativada
4. Role para baixo e clique em **"Senhas de app"**
5. Selecione **"Mail"** como aplicativo
6. Gere uma nova senha de app
7. Copie a senha gerada (16 caracteres)
8. Cole no arquivo `.env.local` na variável `EMAIL_PASS`

### 3. Estrutura do Email

O sistema enviará emails formatados com:

- **Assunto**: "Nova Solicitação de Consultoria - [Nome da Empresa]"
- **Para**: ultratechsistemas@gmail.com
- **Reply-To**: Email do cliente (permite responder diretamente)
- **Template HTML**: Email profissional com todas as informações do formulário

### 4. Campos do Formulário

O email incluirá todas as informações preenchidas:

- ✅ Dados da empresa/integrador
- ✅ Informações do responsável técnico
- ✅ Dados de contato (telefone, email)
- ✅ Localização (cidade, estado)
- ✅ Tipo de cliente e serviço necessário
- ✅ Potência estimada (se informada)
- ✅ Concessionária (se informada)
- ✅ Descrição detalhada do projeto
- ✅ Confirmação de aceite da LGPD

### 5. Validações Implementadas

- ✅ Campos obrigatórios
- ✅ Validação de email
- ✅ Sanitização de dados
- ✅ Tratamento de erros
- ✅ Feedback visual para o usuário

### 6. Segurança

- ✅ Senha de app (não senha principal)
- ✅ Validação server-side
- ✅ Sanitização de entrada
- ✅ Rate limiting (pode ser implementado)

### 7. Teste

Para testar o sistema:

1. Configure as variáveis de ambiente
2. Inicie o servidor: `npm run dev`
3. Acesse o formulário de contato
4. Preencha e envie o formulário
5. Verifique se o email chegou em ultratechsistemas@gmail.com

### 8. Troubleshooting

**Erro de autenticação:**

- Verifique se a senha de app está correta
- Confirme se a verificação em duas etapas está ativada

**Email não enviado:**

- Verifique os logs do console
- Confirme se as variáveis de ambiente estão corretas
- Teste a conexão com o Gmail

**Formulário não responde:**

- Verifique se a API route está funcionando
- Confirme se o JavaScript está habilitado
- Verifique os logs do navegador

---

**Importante**: Mantenha o arquivo `.env.local` seguro e nunca o commite no Git!
