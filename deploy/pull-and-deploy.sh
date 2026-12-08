#!/usr/bin/env bash
set -euo pipefail

# One-command pull & live reload script for AWS EC2
APP_DIR="${1:-$(pwd)}"
cd "$APP_DIR"

echo "Pulling latest changes from GitHub (main)..."
git fetch origin main
git pull --ff-only origin main

echo "Installing dependencies..."
npm install

echo "Building production frontend..."
npm run build

echo "Reloading Nhurdel with PM2..."
pm2 startOrReload ecosystem.config.cjs --update-env
pm2 save

sleep 2
curl -fsS http://127.0.0.1:3000/api/health
echo ""
echo "Nhurdel is live on EC2!"
