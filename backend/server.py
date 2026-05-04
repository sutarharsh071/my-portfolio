import http.server
import socketserver
import json
import smtplib
from email.message import EmailMessage

PORT = 5000

# --- CONFIGURATION ---
# Replace with your Gmail App Password
EMAIL_ADDRESS = "sutarharsh071@gmail.com"
EMAIL_PASSWORD = "YOUR_APP_PASSWORD_HERE"
# ---------------------

class ContactFormHandler(http.server.SimpleHTTPRequestHandler):
    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()

    def do_POST(self):
        if self.path == '/api/contact':
            content_length = int(self.headers['Content-Length'])
            post_data = self.rfile.read(content_length)
            
            try:
                data = json.loads(post_data.decode('utf-8'))
                name = data.get('name', 'Unknown')
                email = data.get('email', 'No Email')
                message = data.get('message', '')

                # Only attempt to send if password is provided
                if EMAIL_PASSWORD == "YOUR_APP_PASSWORD_HERE":
                    raise Exception("Gmail App Password not configured in server.py")

                # Send Email
                msg = EmailMessage()
                msg.set_content(f"Name: {name}\nEmail: {email}\n\nMessage:\n{message}")
                msg['Subject'] = f"New Portfolio Contact from {name}"
                msg['From'] = EMAIL_ADDRESS
                msg['To'] = EMAIL_ADDRESS

                # Connect to Gmail SMTP server
                server = smtplib.SMTP_SSL('smtp.gmail.com', 465)
                server.login(EMAIL_ADDRESS, EMAIL_PASSWORD)
                server.send_message(msg)
                server.quit()

                self.send_response(200)
                self.send_header('Access-Control-Allow-Origin', '*')
                self.send_header('Content-Type', 'application/json')
                self.end_headers()
                self.wfile.write(json.dumps({'status': 'success'}).encode('utf-8'))

            except Exception as e:
                print(f"Error: {e}")
                self.send_response(500)
                self.send_header('Access-Control-Allow-Origin', '*')
                self.send_header('Content-Type', 'application/json')
                self.end_headers()
                self.wfile.write(json.dumps({'status': 'error', 'message': str(e)}).encode('utf-8'))
        else:
            self.send_response(404)
            self.end_headers()

print(f"Backend Server running on port {PORT}")
print("Waiting for contact form submissions...")
socketserver.TCPServer(("", PORT), ContactFormHandler).serve_forever()
