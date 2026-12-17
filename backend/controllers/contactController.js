const nodemailer = require('nodemailer');

const submitContact = async (req, res, next) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      const error = new Error('All required fields must be filled');
      error.statusCode = 400;
      return next(error);
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      const error = new Error('Invalid email format');
      error.statusCode = 400;
      return next(error);
    }

    // Validate phone if provided
    if (phone && !/^[\d\s\-\+\(\)]{10,}$/.test(phone)) {
      const error = new Error('Invalid phone number format');
      error.statusCode = 400;
      return next(error);
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: parseInt(process.env.SMTP_PORT) || 587,
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER || process.env.EMAIL_USER,
        pass: process.env.SMTP_PASS || process.env.EMAIL_PASS,
      },
    });

    // Verify transporter configuration
    await transporter.verify();

    const mailOptions = {
      from: `"Cafe Bliss Contact" <${process.env.SMTP_USER || process.env.EMAIL_USER}>`,
      to: process.env.CONTACT_RECEIVER_EMAIL || process.env.CONTACT_EMAIL || process.env.EMAIL_USER,
      replyTo: email, // Use customer's email as replyTo
      subject: `Contact Form: ${subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #4b3025;">New Contact Form Submission</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #eadfd4; font-weight: bold;">Name:</td>
              <td style="padding: 10px; border-bottom: 1px solid #eadfd4;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #eadfd4; font-weight: bold;">Email:</td>
              <td style="padding: 10px; border-bottom: 1px solid #eadfd4;">${email}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #eadfd4; font-weight: bold;">Phone:</td>
              <td style="padding: 10px; border-bottom: 1px solid #eadfd4;">${phone || 'Not provided'}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #eadfd4; font-weight: bold;">Subject:</td>
              <td style="padding: 10px; border-bottom: 1px solid #eadfd4;">${subject}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #eadfd4; font-weight: bold; vertical-align: top;">Message:</td>
              <td style="padding: 10px; border-bottom: 1px solid #eadfd4;">${message.replace(/\n/g, '<br>')}</td>
            </tr>
          </table>
          <p style="margin-top: 20px; color: #947d6c; font-size: 14px;">Sent from Cafe Bliss Contact Form</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);

    res.status(200).json({ success: true, message: 'Message sent successfully! We\'ll get back to you soon.' });
  } catch (error) {
    console.error('Contact form error:', error);
    next(error);
  }
};

module.exports = {
  submitContact,
};