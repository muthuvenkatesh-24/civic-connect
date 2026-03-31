require('dotenv').config();

const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ status: 'ok' });
});

const EMAIL_USER = process.env.EMAIL_USER;
// Allow copy-pasted Gmail app passwords with spaces (e.g., "abcd efgh ijkl mnop")
const EMAIL_PASS = (process.env.EMAIL_PASS || '').replace(/\s+/g, '');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: EMAIL_USER,
    pass: EMAIL_PASS
  }
});

app.post('/api/send-complaint', async (req, res) => {
  try {
    const { name, email, address, issueType, description } = req.body || {};

    if (!name || !email || !address || !issueType || !description) {
      return res.status(400).json({
        message: 'Missing required fields'
      });
    }

    if (!EMAIL_USER || !EMAIL_PASS) {
      return res.status(500).json({
        message: 'Email credentials are not configured on the server'
      });
    }

    const subject = `CivicConnect Complaint: ${issueType}`;

    const text = [
      'A new CivicConnect complaint has been submitted.',
      '',
      `Name: ${name}`,
      `Email: ${email}`,
      `Address: ${address}`,
      `Issue Type: ${issueType}`,
      '',
      'Description:',
      description
    ].join('\n');

    await transporter.sendMail({
      from: EMAIL_USER,
      to: 'muthuvenkat2426@gmail.com',
      subject,
      text
    });

    return res.json({ message: 'Complaint sent successfully' });
  } catch (err) {
    return res.status(500).json({
      message: 'Failed to send complaint',
      error: err?.message || 'Unknown error'
    });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});

