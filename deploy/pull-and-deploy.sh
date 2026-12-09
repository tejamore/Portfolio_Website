#!/usr/bin/env bash
set -e

cd /home/ubuntu/Portfolio_Website

# 1. Back up proposalScenes.ts and remove untracked copy to prevent git pull conflicts
if [ -f src/data/proposalScenes.ts ]; then
  cp src/data/proposalScenes.ts /tmp/proposalScenes.ts.bak
  if ! git ls-files --error-unmatch src/data/proposalScenes.ts >/dev/null 2>&1; then
    rm -f src/data/proposalScenes.ts
  fi
fi

# 2. Pull latest updates from GitHub
git pull origin main

# 3. Restore proposalScenes.ts if GitHub did not include it
if [ ! -f src/data/proposalScenes.ts ] && [ -f /tmp/proposalScenes.ts.bak ]; then
  mkdir -p src/data
  cp /tmp/proposalScenes.ts.bak src/data/proposalScenes.ts
fi

# 4. Install packages and build production files
npm install
npm run build

# 5. Reload backend API (bookings Excel + human voice) if PM2 is installed
if command -v pm2 >/dev/null 2>&1; then
  pm2 startOrReload ecosystem.config.cjs --update-env
  pm2 save
fi

# 6. Preserve Nginx folder permissions and reload
chmod o+x /home/ubuntu /home/ubuntu/Portfolio_Website
chmod -R o+rX /home/ubuntu/Portfolio_Website/dist
sudo systemctl reload nginx

echo "Deploy complete! Live at https://nhurdel.in"
