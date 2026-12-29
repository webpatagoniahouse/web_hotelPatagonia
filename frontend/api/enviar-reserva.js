import nodemailer from 'nodemailer';

const escapeHtml = (value = '') =>
  String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[char]));

const cleanHeader = (value = '') =>
  String(value).replace(/[\r\n]+/g, ' ').trim();

const PROGRAMAS_PESCA = {
  '8dias': 'Programa 8 Días / 7 Noches',
  '12dias': 'Programa 12 Días / 11 Noches',
  personalizado: 'Salida Personalizada',
};

const DESTINOS_SALVAJE = {
  norte: 'La Gran Ruta Norte (Pumalín y Futaleufú)',
  sur: 'Valles, Lagos y Glaciares (Ruta Sur)',
  medida: 'Carretera Austral a Medida',
  lorenzo: 'Campamento Base en Macizo San Lorenzo',
  jeinimeni: 'Exploración Cordillera Jeinimeni',
  hielosur: 'Campo de Hielo Sur',
};

const CONFIG = {
  tinajas: {
    etiqueta: 'Tinajas',
    getDestino: () => process.env.MAIL_TINAJAS || 'recepcion@patagonia-house.com',
    getFilas: (d) => [
      ['Nombre completo', `${d.nombre} ${d.apellido}`.trim()],
      ['Email', d.email],
      ['Teléfono', d.telefono || 'No indicado'],
      ['Medio de contacto', d.medioContacto || 'No especificado'],
      ['Cantidad de personas', d.personas || 'No indicado'],
      ['Fecha deseada', d.fecha || 'Por definir'],
      ['Horario', d.horario || 'Por definir'],
    ],
  },
  pesca: {
    etiqueta: 'Pesca con Mosca',
    getDestino: () =>
      process.env.MAIL_PESCA || process.env.MAIL_RUTH || 'info@salvajecorazon.com',
    getFilas: (d) => [
      ['Nombre completo', `${d.nombre} ${d.apellido}`.trim()],
      ['Email', d.email],
      ['Teléfono', d.telefono || 'No indicado'],
      ['Programa de interés', PROGRAMAS_PESCA[d.programa] || d.programa || 'No especificado'],
      ['N° de pescadores', d.pescadores || 'No indicado'],
      ['Fechas tentativas', d.fechas || 'Por definir'],
      ['Notas / requerimientos', d.notas || 'Sin comentarios'],
    ],
  },
  salvaje_corazon: {
    etiqueta: 'Salvaje Corazón',
    getDestino: () =>
      process.env.MAIL_EXPEDICIONES || process.env.MAIL_RUTH || 'info@salvajecorazon.com',
    getFilas: (d) => [
      ['Nombre completo', `${d.nombre} ${d.apellido}`.trim()],
      ['Email', d.email],
      ['Teléfono', d.telefono || 'No indicado'],
      ['Destino de interés', DESTINOS_SALVAJE[d.destino] || d.destino || 'No especificado'],
      ['N° de personas', d.personas || 'No indicado'],
      ['Fechas tentativas', d.fechas || 'Por definir'],
      ['Notas / requerimientos', d.notas || 'Sin comentarios'],
    ],
  },
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método no permitido.' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: 'Formato JSON inválido.' });
    }
  }

  const { tipo, website, ...data } = body || {};

  // Campo trampa anti-bots
  if (website) {
    return res.status(200).json({ ok: true });
  }

  const cfg = CONFIG[tipo];
  const email = cleanHeader(data.email);
  const nombre = cleanHeader(data.nombre);
  const apellido = cleanHeader(data.apellido);

  if (!cfg || !nombre || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Revisa los campos obligatorios y el correo.' });
  }

  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.error('Faltan credenciales SMTP_USER / SMTP_PASS');
    return res.status(500).json({ error: 'Servicio de correo no configurado.' });
  }

  const filas = cfg.getFilas({ ...data, nombre, apellido, email });
  const nombreCompleto = `${nombre} ${apellido}`.trim();
  const port = Number(process.env.SMTP_PORT || 465);

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port,
    secure: port === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  const html = `
    <div style="font-family:sans-serif;color:#28211A;">
      <h2 style="margin:0 0 12px;color:#2C3E35;">
        Nueva solicitud web — ${escapeHtml(cfg.etiqueta)}
      </h2>
      <table cellpadding="8" cellspacing="0" border="1" style="border-collapse:collapse;border-color:#e5e7eb;font-size:14px;">
        ${filas
          .map(
            ([label, value]) =>
              `<tr><th align="left" style="background:#F4F1EA;color:#2C3E35;">${escapeHtml(label)}</th><td>${escapeHtml(value)}</td></tr>`
          )
          .join('')}
      </table>
    </div>
  `;

  const text = [
    `Nueva solicitud web — ${cfg.etiqueta}`,
    '',
    ...filas.map(([label, value]) => `${label}: ${value}`),
  ].join('\n');

  try {
    await transporter.sendMail({
      from: `"Web Patagonia House" <${process.env.SMTP_USER}>`,
      to: cfg.getDestino(),
      replyTo: email,
      subject: `[Web ${cfg.etiqueta}] ${nombreCompleto}`,
      text,
      html,
    });

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error(`Error enviando correo (${tipo}):`, err);
    return res.status(500).json({ error: 'No se pudo enviar la solicitud. Intenta nuevamente.' });
  }
}