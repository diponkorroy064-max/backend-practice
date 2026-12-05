import nodemailer from "nodemailer";

interface SendEmailOptions {
      to: string;
      subject: string;
      html: string;
      text?: string;
}

const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: Number(process.env.SMTP_PORT || 587),
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
      },
});

export const sendEmail = async ({
      to,
      subject,
      html,
      text,
}: SendEmailOptions): Promise<void> => {
      await transporter.sendMail({
            from: process.env.MAIL_FROM || process.env.SMTP_USER,
            to,
            subject,
            html,
            text,
      });
};
