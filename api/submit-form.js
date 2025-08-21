// A simple Node.js Serverless Function for Vercel

export default async function handler(req, res) {
  // We only want to process POST requests
  if (req.method !== 'POST') {
    // If the request is not POST, send a 405 Method Not Allowed error
    res.status(405).json({ success: false, message: 'Method Not Allowed' });
    return;
  }

  try {
    // Vercel's serverless environment automatically parses form data
    const formData = req.body;

    // Here, you can process the form data.
    // For example, you can log it to the console to see the data you received.
    console.log('Received form submission:');
    console.log(formData);

    // **To send an email, you would add your code here, e.g., using a library like Nodemailer.**
    // const nodemailer = require('nodemailer');
    // ... (configure and send email) ...

    // You can also save the data to a database like MySQL, PostgreSQL, or a NoSQL database.

    // Send a success response back to the client
    res.status(200).json({ success: true, message: 'Form submitted successfully!' });

  } catch (error) {
    // If there is any error during processing, send a 500 status code
    console.error('Error processing form submission:', error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
}