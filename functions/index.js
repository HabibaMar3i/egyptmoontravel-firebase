const functions = require('firebase-functions');
const nodemailer = require('nodemailer');
const admin = require('firebase-admin');
admin.initializeApp();

// Configure Nodemailer (using Gmail as an example)
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'egyptmoontravel25@gmail.com', // Replace with your Gmail address
    pass: 'Oriac@Moon22', // Replace with your Gmail password or app-specific password
  },
});

exports.sendWhatsAppNotification = functions.firestore
  .document('messages/{messageId}')
  .onCreate(async (snapshot, context) => {
    const message = snapshot.data();

    const mailOptions = {
      from: 'egyptmoontravel25@gmail.com', // Sender email
      to: '201002461115@c.us', // Replace with your WhatsApp email address
      subject: 'New Message Notification', // Subject line
      text: `New message from ${message.displayName || 'User'}: ${message.text}`, // Message body
    };

    try {
      await transporter.sendMail(mailOptions);
      console.log('WhatsApp notification sent successfully');
    } catch (error) {
      console.error('Error sending WhatsApp notification:', error);
    }
  });