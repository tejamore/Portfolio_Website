# Deploy Nhurdel from GitHub to AWS EC2

This project is pre-configured for **GitHub Actions → AWS EC2 (Ubuntu 22.04 / 24.04)** using **Node.js 22 LTS**, **PM2**, and **Nginx**.

---

## 1. Push Project to GitHub
Export/save this project to a GitHub repository (with `main` as the default branch).  
`.gitignore` already excludes `node_modules/`, `dist/`, `.env`, and `data/` so secrets and customer Excel bookings are never committed.

---

## 2. One-Time Setup on Your EC2 Instance
In AWS EC2 Security Group, allow inbound traffic on:
- **SSH (22)** — your IP
- **HTTP (80)** — `0.0.0.0/0`
- **HTTPS (443)** — `0.0.0.0/0`

SSH into your EC2 server and run:

```bash
# Install Node.js 22 LTS, PM2, Git, and Nginx
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt-get install -y nodejs git nginx
sudo npm install -g pm2

# Clone your GitHub repository
sudo mkdir -p /var/www/nhurdel
sudo chown -R $USER:$USER /var/www/nhurdel
git clone https://github.com/YOUR_USERNAME/YOUR_REPO.git /var/www/nhurdel
cd /var/www/nhurdel

# Create production .env file
cat << 'EOF' > .env
NODE_ENV=production
PORT=3000
GEMINI_API_KEY=your_gemini_api_key_here
ADMIN_EXPORT_PASSCODE=choose_a_strong_passcode_min_8_chars
EOF
chmod 600 .env

# Install, build, and start with PM2
npm install
npm run build
pm2 start ecosystem.config.cjs
pm2 save
pm2 startup
```

Configure Nginx to serve the app on port 80:

```bash
sudo cp /var/www/nhurdel/deploy/nginx.conf /etc/nginx/sites-available/nhurdel
sudo ln -sf /etc/nginx/sites-available/nhurdel /etc/nginx/sites-enabled/nhurdel
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t && sudo systemctl reload nginx
```

Verify it is live:
```bash
curl http://127.0.0.1:3000/api/health
```
Now visit `http://YOUR_EC2_PUBLIC_IP` in your browser!

---

## 3. Enable Automatic Deploy on Every GitHub Push
In your GitHub repository, open **Settings → Secrets and variables → Actions → New repository secret** and add:

| Secret Name | Value |
| --- | --- |
| `EC2_HOST` | Your EC2 Public IP or domain |
| `EC2_USER` | `ubuntu` (or `ec2-user` for Amazon Linux) |
| `EC2_SSH_KEY` | Full contents of your EC2 `.pem` private key |
| `EC2_APP_DIR` | `/var/www/nhurdel` |

Every push to `main` will automatically pull, build, reload PM2, and verify `/api/health`.

---

## 4. Optional: Free HTTPS (SSL) with Your Domain
Point your domain's `A` record to your EC2 Public IP, then run:
```bash
sudo apt-get install -y certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

---

## Where Bookings Excel File Lives on EC2
All Discovery Chatbot leads are automatically saved on your EC2 disk at:
`/var/www/nhurdel/data/discovery-bookings.xlsx`
