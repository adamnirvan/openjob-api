import 'dotenv/config';
import nodemailer from 'nodemailer';
import pool from '../config/database.js';
import { connectRabbitMQ } from '../config/rabbitmq.js';
import { QUEUE } from './application-events.js';

let transporter;

const isMailConfigured = () => Boolean(
  process.env.MAIL_HOST &&
  process.env.MAIL_USER &&
  process.env.MAIL_PASSWORD
);

const getTransporter = () => {
  if (!transporter) {
    const port = Number(process.env.MAIL_PORT || 587);

    transporter = nodemailer.createTransport({
      host: process.env.MAIL_HOST,
      port,
      secure: port === 465,
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASSWORD,
      },
    });
  }

  return transporter;
};

const startApplicationNotificationConsumer = async () => {
  const channel = await connectRabbitMQ();
  await channel.assertQueue(QUEUE, { durable: true });
  channel.prefetch(5);
  await channel.consume(QUEUE, async msg => {
    if (!msg) return;
    try {
      const payload = JSON.parse(msg.content.toString());
      const applicationId = payload?.application_id;

      if (!applicationId) {
        console.error('[RabbitMQ] Invalid application notification payload.');
        channel.ack(msg);
        return;
      }

      const { rows } = await pool.query(
        `SELECT a.id, a.created_at,
          u.name AS applicant_name,
          u.email AS applicant_email,
          c.name AS company_name,
          owner.email AS owner_email,
          owner.name AS owner_name,
          j.title AS job_title
   FROM applications a
   JOIN users u ON u.id = a.user_id
   JOIN jobs j ON j.id = a.job_id
   JOIN companies c ON c.id = j.company_id
   LEFT JOIN users owner ON owner.id = c.owner_id
   WHERE a.id = $1`,
        [applicationId],
      );

      const application = rows[0];

      if (!application) {
        console.warn('[RabbitMQ] Application not found:', applicationId);
        channel.ack(msg);
        return;
      }

      if (!application.owner_email) {
        console.warn('[RabbitMQ] Company owner email unavailable.');
        channel.ack(msg);
        return;
      }

      if (!isMailConfigured()) {
        console.warn('[RabbitMQ] MAIL_* is not configured.');
        channel.ack(msg);
        return;
      }

      await getTransporter().sendMail({
        from: process.env.MAIL_USER,
        to: application.owner_email,
        subject: `Lamaran baru untuk ${application.job_title}`,
        text: `Halo ${application.owner_name || 'Pemilik perusahaan'}, ${application.applicant_name} (${application.applicant_email}) mengirim lamaran untuk posisi ${application.job_title} di ${application.company_name} pada ${new Date(application.created_at).toLocaleString('id-ID')}.`,
      });

      channel.ack(msg);
    } catch (error) {
      console.error('[RabbitMQ] Notification failed:', error);
      channel.nack(msg, false, true);
    }
  });
  console.log('[RabbitMQ] Application notification consumer ready');
};
export { startApplicationNotificationConsumer };
