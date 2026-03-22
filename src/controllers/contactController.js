const { validationResult } = require('express-validator');
const Contact = require('../models/Contact');
const { sendContactEmail } = require('../config/mailer');

const createContact = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const contact = await Contact.create(req.body);
  await sendContactEmail(contact);

  res.status(201).json({
    message: 'Gửi liên hệ thành công. Admin sẽ phản hồi sớm.',
    data: contact,
  });
};

const getContacts = async (req, res) => {
  const contacts = await Contact.find().sort({ createdAt: -1 });
  res.json(contacts);
};

module.exports = { createContact, getContacts };
