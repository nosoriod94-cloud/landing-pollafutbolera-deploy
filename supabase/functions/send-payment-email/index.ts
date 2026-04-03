import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { name, email, price, source } = await req.json();

    if (!name || !email) {
      return new Response(
        JSON.stringify({ error: "name and email are required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
    if (!RESEND_API_KEY) {
      throw new Error("RESEND_API_KEY is not configured");
    }

    const isEspecial = source === "grupo_especial";
    const displayPrice = isEspecial ? "20,000" : "50,000";
    const priceInt = isEspecial ? 20000 : 50000;

    const greetingLine = isEspecial
      ? `Gracias por inscribirte con nuestro <strong>precio especial de $${displayPrice} COP</strong>. ¡Eres parte de nuestro grupo de confianza!`
      : `Gracias por registrarte en <strong>Polla Futbolera</strong>. Estás a un paso de tener tu licencia para el Mundial 2026.`;

    const priceBadge = isEspecial
      ? `<p style="color:#166534;font-size:11px;text-transform:uppercase;letter-spacing:1px;margin:0 0 4px;">🎉 Precio Especial</p>
         <p style="color:#09090F;font-size:36px;font-weight:bold;margin:0;">$${displayPrice} <span style="font-size:14px;color:#555;">.00 COP</span></p>
         <p style="color:#999;font-size:12px;margin:6px 0 0;text-decoration:line-through;">Precio regular: $50,000.00 COP</p>`
      : `<p style="color:#166534;font-size:13px;text-transform:uppercase;letter-spacing:1px;margin:0 0 8px;">Licencia Polla Futbolera</p>
         <p style="color:#09090F;font-size:36px;font-weight:bold;margin:0;">$${displayPrice} <span style="font-size:14px;color:#555;">.00 COP</span></p>
         <p style="color:#777;font-size:12px;margin:8px 0 0;">Pago único · Sin renovaciones</p>`;

    const htmlContent = `
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin:0;padding:0;background-color:#f4f4f4;font-family:Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f4f4;padding:40px 0;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,0.08);">
          
          <!-- Header -->
          <tr>
            <td style="background-color:#09090F;padding:30px 40px;text-align:center;">
              <h1 style="color:#22C55E;font-size:28px;margin:0;font-family:'Bebas Neue',Arial,sans-serif;letter-spacing:2px;">⚽ POLLA FUTBOLERA</h1>
              <p style="color:#E4E9F0;font-size:14px;margin:8px 0 0;">Mundial 2026</p>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:40px;">
              <h2 style="color:#09090F;font-size:22px;margin:0 0 10px;">¡Hola, ${name}! 👋</h2>
              <p style="color:#555;font-size:15px;line-height:1.6;margin:0 0 25px;">
                ${greetingLine}
              </p>

              <!-- Pricing Box -->
              <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#F0FDF4;border:2px solid #22C55E;border-radius:10px;margin-bottom:25px;">
                <tr>
                  <td style="padding:20px;text-align:center;">
                    ${priceBadge}
                  </td>
                </tr>
              </table>

              <p style="color:#555;font-size:15px;line-height:1.6;margin:0 0 5px;"><strong>Tu licencia incluye:</strong></p>
              <ul style="color:#555;font-size:14px;line-height:1.8;margin:0 0 25px;padding-left:20px;">
                <li>Crea y administra <strong>3 pollas</strong></li>
                <li>Hasta <strong>50 participantes</strong> por polla</li>
                <li>Nombre personalizado para cada polla</li>
                <li>Aprueba participantes manualmente</li>
                <li>Tabla de posiciones en tiempo real</li>
              </ul>

              <!-- Payment Methods -->
              <h3 style="color:#09090F;font-size:18px;margin:0 0 15px;">💳 Métodos de pago</h3>
              
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:25px;">
                <!-- Nequi -->
                <tr>
                  <td style="padding:12px 16px;background-color:#F8F9FA;border-radius:8px;margin-bottom:8px;">
                    <p style="margin:0;font-size:15px;font-weight:bold;color:#09090F;">Nequi</p>
                    <p style="margin:4px 0 0;font-size:14px;color:#555;">Celular: <strong>300 123 4567</strong></p>
                  </td>
                </tr>
                <tr><td style="height:8px;"></td></tr>
                
                <!-- Bancolombia -->
                <tr>
                  <td style="padding:12px 16px;background-color:#F8F9FA;border-radius:8px;">
                    <p style="margin:0;font-size:15px;font-weight:bold;color:#09090F;">Bancolombia</p>
                    <p style="margin:4px 0 0;font-size:14px;color:#555;">Cuenta de ahorros: <strong>123-456789-00</strong></p>
                    <p style="margin:2px 0 0;font-size:13px;color:#777;">Titular: Polla Futbolera S.A.S</p>
                  </td>
                </tr>
                <tr><td style="height:8px;"></td></tr>
                
                <!-- Daviplata -->
                <tr>
                  <td style="padding:12px 16px;background-color:#F8F9FA;border-radius:8px;">
                    <p style="margin:0;font-size:15px;font-weight:bold;color:#09090F;">Daviplata</p>
                    <p style="margin:4px 0 0;font-size:14px;color:#555;">Celular: <strong>300 123 4567</strong></p>
                  </td>
                </tr>
              </table>

              <!-- Instructions -->
              <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#FFF7ED;border:1px solid #FDBA74;border-radius:10px;margin-bottom:25px;">
                <tr>
                  <td style="padding:20px;">
                    <h4 style="color:#9A3412;font-size:15px;margin:0 0 10px;">📋 Instrucciones para completar tu compra</h4>
                    <ol style="color:#555;font-size:14px;line-height:1.8;margin:0;padding-left:20px;">
                      <li>Realiza la transferencia por <strong>$${displayPrice} COP</strong> a cualquiera de los métodos de pago anteriores.</li>
                      <li>Toma captura de pantalla o descarga el comprobante de pago.</li>
                      <li>Responde a este correo adjuntando el comprobante.</li>
                      <li>Te confirmaremos tu licencia en máximo <strong>24 horas hábiles</strong>.</li>
                    </ol>
                  </td>
                </tr>
              </table>

              <p style="color:#555;font-size:14px;line-height:1.6;">
                Si tienes alguna pregunta, no dudes en responder a este correo. Estamos para ayudarte.
              </p>

              <p style="color:#09090F;font-size:15px;font-weight:bold;margin:25px 0 0;">
                ¡Nos vemos en la cancha! ⚽🏆
              </p>
              <p style="color:#777;font-size:14px;margin:5px 0 0;">— El equipo de Polla Futbolera</p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#09090F;padding:20px 40px;text-align:center;">
              <p style="color:#777;font-size:12px;margin:0;">© 2025 Polla Futbolera. Todos los derechos reservados.</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

    const subjectLine = isEspecial
      ? "⚽ Tu precio especial — Polla Futbolera"
      : "⚽ Tu licencia Polla Futbolera — Detalles de pago";

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "Polla Futbolera <hola@pollafutbolera.online>",
        to: [email],
        subject: subjectLine,
        html: htmlContent,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      console.error("Resend error:", data);
      return new Response(JSON.stringify({ error: "Failed to send email", details: data }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ success: true, data }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
