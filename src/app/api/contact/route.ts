import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: NextRequest) {
  try {
    console.log("📧 API de contato chamada");
    const body = await request.json();
    console.log("📧 Dados recebidos:", { empresa: body.empresa, email: body.email });
    const {
      empresa,
      telefone,
      responsavel,
      cargo,
      email,
      cpfCnpj,
      cidade,
      estado,
      tipoCliente,
      tipoServico,
      potencia,
      concessionaria,
      descricaoProjeto,
      lgpd,
    } = body;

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
              <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0;">${email}</td>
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
      subject: `Nova Solicitação de Consultoria - ${empresa}`,
      html: emailTemplate,
      replyTo: email, // Permite responder diretamente para o cliente
    };

    // Envio do email
    console.log("📧 Enviando email...");
    await transporter.sendMail(mailOptions);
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
