#!/bin/bash

echo "🏥 Hospital Management System Setup"
echo "=================================="

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

echo "✅ Docker and Docker Compose are installed"

# Create necessary directories
echo "📁 Creating project directories..."
mkdir -p backend/storage/{app,framework/{cache,sessions,views},logs}
mkdir -p backend/bootstrap/cache

# Set permissions for Laravel
echo "🔐 Setting permissions..."
chmod -R 755 backend/storage
chmod -R 755 backend/bootstrap/cache

# Copy environment file
echo "⚙️ Setting up environment configuration..."
if [ ! -f backend/.env ]; then
    cp backend/env.example backend/.env
    echo "✅ Created .env file"
else
    echo "ℹ️ .env file already exists"
fi

# Generate application key
echo "🔑 Generating application key..."
docker-compose run --rm backend php artisan key:generate

# Start the services
echo "🚀 Starting Docker services..."
docker-compose up -d

# Wait for services to be ready
echo "⏳ Waiting for services to start..."
sleep 30

# Run database migrations
echo "🗄️ Setting up database..."
docker-compose exec backend php artisan migrate --force

# Install frontend dependencies
echo "📦 Installing frontend dependencies..."
docker-compose exec frontend npm install

echo ""
echo "🎉 Setup complete!"
echo ""
echo "🌐 Access the application:"
echo "   Frontend: http://localhost:3000"
echo "   Backend API: http://localhost:8000"
echo "   phpMyAdmin: http://localhost:8080"
echo ""
echo "🔐 Default login credentials:"
echo "   Admin: admin@hospital.com / password"
echo "   Doctor: doctor@hospital.com / password"
echo "   Receptionist: receptionist@hospital.com / password"
echo ""
echo "🧪 To run tests:"
echo "   cd tests && npm install && npx playwright install && npm test"
echo ""
echo "🛑 To stop the application:"
echo "   docker-compose down"
