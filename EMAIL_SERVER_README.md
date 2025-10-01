# designX Email Server

A Node.js backend server that sends order emails using Gmail SMTP.

## 🚀 Quick Start

### 1. Start the Email Server
```bash
./start-server.sh
```

Or manually:
```bash
npm install
node server.js
```

### 2. Server Information
- **URL**: http://localhost:3001
- **Gmail**: designxcreativity@gmail.com
- **App Password**: revo jiem khmd skpb

## 📧 Endpoints

### Health Check
```bash
curl http://localhost:3001/health
```

### Test Email
```bash
curl -X POST http://localhost:3001/test-email
```

### Send Order Email
```bash
curl -X POST -H "Content-Type: application/json" \
  -d '{
    "order_id": "ORDER123",
    "order_date": "10/1/2025, 1:50:00 PM",
    "customer_name": "John Doe",
    "customer_email": "john@example.com",
    "customer_address": "123 Main St, Kathmandu, bagmati",
    "payment_method": "cod",
    "order_total": "Rs. 850",
    "order_items": "Inspiration Tshirt x1 (Rs. 850)"
  }' \
  http://localhost:3001/send-email
```

## 🔧 Configuration

The server is configured with:
- **Gmail SMTP**: smtp.gmail.com:587
- **Authentication**: designxcreativity@gmail.com
- **App Password**: revo jiem khmd skpb

## 📋 Email Content

Each order email includes:
- Order ID
- Date and time
- Customer details
- Shipping address
- Payment method
- Total amount
- List of ordered items

## 🧪 Testing

1. **Start the server**: `./start-server.sh`
2. **Test health**: `curl http://localhost:3001/health`
3. **Test email**: `curl -X POST http://localhost:3001/test-email`
4. **Check your Gmail**: designxcreativity@gmail.com

## 🎯 Integration

The website's `checkout.js` automatically calls:
```
POST http://localhost:3001/send-email
```

When customers complete their orders.

## ⚠️ Important Notes

1. **Keep the server running** while testing orders
2. **Check Gmail spam folder** if emails don't arrive
3. **App password** must be valid for Gmail SMTP
4. **Server must be accessible** from your website

## 🛠️ Troubleshooting

### Server won't start
- Check if Node.js is installed: `node --version`
- Install dependencies: `npm install`

### Emails not sending
- Verify Gmail app password is correct
- Check Gmail spam folder
- Ensure server is running on port 3001

### Connection refused
- Make sure server is running: `./start-server.sh`
- Check if port 3001 is available
