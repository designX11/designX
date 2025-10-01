const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Gmail SMTP Configuration
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'designxcreativity@gmail.com',
        pass: 'revo jiem khmd skpb' // App Password
    }
});

// Email endpoint
app.post('/send-email', async (req, res) => {
    try {
        const {
            order_id,
            order_date,
            customer_name,
            customer_email,
            customer_address,
            payment_method,
            order_total,
            order_items
        } = req.body;

        // Create email content
        const mailOptions = {
            from: 'designxcreativity@gmail.com',
            to: 'designxcreativity@gmail.com',
            subject: `New Order Received - ${order_id}`,
            text: `New Order Received!

Order Details:
- Order ID: ${order_id}
- Date: ${order_date}
- Customer: ${customer_name}
- Email: ${customer_email}
- Address: ${customer_address}
- Payment Method: ${payment_method}
- Total Amount: ${order_total}

Items Ordered:
${order_items}

Please process this order as soon as possible.

Best regards,
designX Website`
        };

        // Send email
        const info = await transporter.sendMail(mailOptions);
        
        console.log('Email sent successfully:', info.messageId);
        
        res.json({
            success: true,
            message: 'Order email sent successfully to designxcreativity@gmail.com',
            messageId: info.messageId
        });

    } catch (error) {
        console.error('Error sending email:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to send email',
            error: error.message
        });
    }
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({
        status: 'OK',
        message: 'Email server is running',
        timestamp: new Date().toISOString()
    });
});

// Test endpoint
app.post('/test-email', async (req, res) => {
    try {
        const mailOptions = {
            from: 'designxcreativity@gmail.com',
            to: 'designxcreativity@gmail.com',
            subject: 'Test Email from designX Server',
            text: `This is a test email from the designX email server.

Server is working correctly!

Timestamp: ${new Date().toISOString()}

Best regards,
designX Email Server`
        };

        const info = await transporter.sendMail(mailOptions);
        
        res.json({
            success: true,
            message: 'Test email sent successfully',
            messageId: info.messageId
        });

    } catch (error) {
        console.error('Error sending test email:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to send test email',
            error: error.message
        });
    }
});

// Contact form email endpoint
app.post('/contact-email', async (req, res) => {
    try {
        const { name, email, subject, message } = req.body || {};

        if (!name || !email || !subject || !message) {
            return res.status(400).json({ success: false, message: 'Missing required fields' });
        }

        const mailOptions = {
            from: 'designxcreativity@gmail.com',
            to: 'designxcreativity@gmail.com',
            subject: `New Contact Message - ${subject}`,
            text: `You have received a new contact message from the website.\n\n` +
                  `Name: ${name}\n` +
                  `Email: ${email}\n` +
                  `Subject: ${subject}\n\n` +
                  `Message:\n${message}\n`
        };

        const info = await transporter.sendMail(mailOptions);
        console.log('Contact email sent:', info.messageId);
        res.json({ success: true, message: 'Message sent successfully' });
    } catch (error) {
        console.error('Error sending contact email:', error);
        res.status(500).json({ success: false, message: 'Failed to send message', error: error.message });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Email server running on http://localhost:${PORT}`);
    console.log(`📧 Ready to send emails to designxcreativity@gmail.com`);
    console.log(`🔗 Health check: http://localhost:${PORT}/health`);
    console.log(`🧪 Test email: POST http://localhost:${PORT}/test-email`);
    console.log(`📨 Send order email: POST http://localhost:${PORT}/send-email`);
});
