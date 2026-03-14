#!/usr/bin/env bash
# Install Docker (if missing) and start PostgreSQL for Better Auth.
# Run with: bash scripts/setup-docker-postgres.sh
# You may be prompted for sudo password.

set -e

if ! command -v docker &>/dev/null; then
  echo "Docker not found. Installing Docker..."
  # Ubuntu/Debian (apt)
  if command -v apt-get &>/dev/null; then
    sudo apt-get update
    sudo apt-get install -y docker.io
    sudo systemctl start docker
    sudo systemctl enable docker
    # Allow current user to run docker without sudo (optional)
    sudo usermod -aG docker "$USER" 2>/dev/null || true
  else
    echo "Please install Docker first: https://docs.docker.com/engine/install/"
    exit 1
  fi
fi

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="$(dirname "$SCRIPT_DIR")"
cd "$PROJECT_DIR"

echo "Starting PostgreSQL container..."
docker compose up -d

echo ""
echo "PostgreSQL is running. Add this to your .env file:"
echo ""
echo "DATABASE_URL=postgresql://better_auth:better_auth_secret@localhost:5432/better_auth"
echo ""
echo "Then run Better Auth migrations: npx @better-auth/cli generate && npx @better-auth/cli migrate"
