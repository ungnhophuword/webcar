const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

const sendContactEmail = async (contact) => {
  if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
    console.warn('Email credentials are missing. Contact email skipped.');
    return;
  }

  await transporter.sendMail({
    from: `WebCar Contact <${process.env.GMAIL_USER}>`,
    to: process.env.ADMIN_EMAIL || process.env.GMAIL_USER,
    subject: `Liên hệ mới từ ${contact.fullName}`,
    html: `
      <h2>Liên hệ mới từ website bán xe</h2>
      <p><strong>Họ tên:</strong> ${contact.fullName}</p>
      <p><strong>Email:</strong> ${contact.email}</p>
      <p><strong>Số điện thoại:</strong> ${contact.phone}</p>
      <p><strong>Nội dung:</strong></p>
      <p>${contact.message}</p>
    `,
  });
};

module.exports = {
  sendContactEmail,
};
