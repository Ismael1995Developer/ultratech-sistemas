import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

// Rate limit simples por IP (mesmo padrão de /api/solicitar-servico).
const lastByIp = new Map<string, number>();
const RATE_MS = 20_000;

function clientIp(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "unknown";
}

// Todo campo vindo do formulário vai para o HTML do e-mail: escapa para que
// ninguém injete link, imagem ou HTML de phishing na caixa da Ultratech.
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Aceita só texto, com tamanho máximo; qualquer outro tipo vira vazio.
function field(value: unknown, max = 200): string {
  return typeof value === "string" ? escapeHtml(value.trim().slice(0, max)) : "";
}

export async function POST(request: NextRequest) {
  try {
    const ip = clientIp(request);
    if (Date.now() - (lastByIp.get(ip) ?? 0) < RATE_MS) {
      return NextResponse.json(
        { error: "Aguarde alguns segundos antes de enviar de novo." },
        { status: 429 }
      );
    }

    const body = await request.json().catch(() => ({}));
    const empresa = field(body.empresa);
    const telefone = field(body.telefone, 30);
    const responsavel = field(body.responsavel);
    const cargo = field(body.cargo);
    const email = typeof body.email === "string" ? body.email.trim().slice(0, 160) : "";
    const cpfCnpj = field(body.cpfCnpj, 30);
    const cidade = field(body.cidade);
    const estado = field(body.estado, 40);
    const tipoCliente = field(body.tipoCliente);
    const tipoServico = field(body.tipoServico);
    const potencia = field(body.potencia, 30);
    const concessionaria = field(body.concessionaria);
    const descricaoProjeto = field(body.descricaoProjeto, 5000);
    const lgpd = body.lgpd === true || body.lgpd === "true";

    // Validação básica dos campos obrigatórios
    if (
      !empresa ||
      !telefone ||
      !responsavel ||
      !cargo ||
      !email ||
      !cpfCnpj ||
      !cidade ||
      !estado ||
      !tipoCliente ||
      !tipoServico ||
      !descricaoProjeto ||
      !lgpd
    ) {
      return NextResponse.json(
        { error: "Todos os campos obrigatórios devem ser preenchidos" },
        { status: 400 }
      );
    }

    // Validação de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Email inválido" }, { status: 400 });
    }

    // Verificar se as variáveis de ambiente estão configuradas
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.error("❌ Variáveis de ambiente não configuradas");
      return NextResponse.json(
        { error: "Configuração de email não encontrada. Entre em contato com o administrador." },
        { status: 500 }
      );
    }

    console.log("📧 Configurando transporter do Nodemailer");
    // Configuração do transporter do Nodemailer
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER, // ultratechsistemas@gmail.com
        pass: process.env.EMAIL_PASS, // Senha de app do Gmail
      },
    });

    // Template do email
    const emailTemplate = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: linear-gradient(135deg, #1e40af, #f97316); color: white; padding: 20px; text-align: center;">
          <h1 style="margin: 0; font-size: 24px;">Nova Solicitação de Consultoria</h1>
          <p style="margin: 10px 0 0 0; opacity: 0.9;">Ultratech Sistemas</p>
        </div>
        
        <div style="padding: 30px; background: #f8fafc;">
          <h2 style="color: #1e40af; margin-top: 0;">Informações da Empresa</h2>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; font-weight: bold; width: 30%;">Empresa/Integrador:</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0;">${empresa}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Responsável:</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0;">${responsavel}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Cargo:</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0;">${cargo}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Telefone:</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0;">${telefone}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Email:</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0;">${escapeHtml(email)}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; font-weight: bold;">CPF/CNPJ:</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0;">${cpfCnpj}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Localização:</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0;">${cidade} - ${estado}</td>
            </tr>
          </table>

          <h2 style="color: #1e40af;">Informações do Projeto</h2>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; font-weight: bold; width: 30%;">Tipo de Cliente:</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0;">${tipoCliente}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Serviço Necessário:</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0;">${tipoServico}</td>
            </tr>
            ${
              potencia
                ? `
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Potência Estimada:</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0;">${potencia} kWp</td>
            </tr>
            `
                : ""
            }
            ${
              concessionaria
                ? `
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Concessionária:</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0;">${concessionaria}</td>
            </tr>
            `
                : ""
            }
          </table>

          <h2 style="color: #1e40af;">Descrição do Projeto</h2>
          <div style="background: white; padding: 15px; border-radius: 8px; border-left: 4px solid #f97316;">
            <p style="margin: 0; line-height: 1.6;">${descricaoProjeto}</p>
          </div>

          <div style="margin-top: 30px; padding: 15px; background: #dcfce7; border-radius: 8px; border-left: 4px solid #22c55e;">
            <p style="margin: 0; color: #166534; font-weight: bold;">
              ✅ Cliente autorizou o uso dos dados conforme LGPD
            </p>
          </div>

          <div style="margin-top: 20px; text-align: center; color: #64748b; font-size: 14px;">
            <p>Este email foi enviado automaticamente através do formulário de contato do site Ultratech Sistemas.</p>
            <p>Data: ${new Date().toLocaleString("pt-BR")}</p>
          </div>
        </div>
      </div>
    `;

    // Configuração do email
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: "ultratechsistemas@gmail.com",
      // Assunto é texto puro (não HTML): usa o valor original, sem quebra de linha.
      subject: `Nova Solicitação de Consultoria - ${String(body.empresa)
        .replace(/[\r\n]+/g, " ")
        .slice(0, 200)}`,
      html: emailTemplate,
      replyTo: email, // Permite responder diretamente para o cliente
    };

    // Envio do email
    console.log("📧 Enviando email...");
    await transporter.sendMail(mailOptions);
    lastByIp.set(ip, Date.now());
    console.log("✅ Email enviado com sucesso!");

    return NextResponse.json(
      {
        success: true,
        message: "Solicitação enviada com sucesso! Nossa equipe entrará em contato em breve.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Erro ao enviar email:", error);
    return NextResponse.json(
      { error: "Erro interno do servidor. Tente novamente mais tarde." },
      { status: 500 }
    );
  }
}
