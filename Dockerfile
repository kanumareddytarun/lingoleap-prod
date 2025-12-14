# ==========================================
# STAGE 1: Build the React Frontend
# ==========================================
FROM node:20-alpine AS frontend-builder

WORKDIR /app/frontend

# Copy frontend package files
COPY lingleap-frontend/package*.json ./
RUN npm install

# Copy frontend source code
COPY lingleap-frontend/ ./

# Build the React app
# Ensure API URL points to the relative path since we serve from same domain
ENV VITE_API_BASE_URL=/api
RUN npm run build

# ==========================================
# STAGE 2: Build the Django Backend
# ==========================================
FROM python:3.11-slim

# Set environment variables
ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1
ENV PORT=8080

WORKDIR /app

# Install system dependencies for Postgres (if needed later)
RUN apt-get update && apt-get install -y libpq-dev gcc && rm -rf /var/lib/apt/lists/*

# Install Python dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy Backend Code
COPY . .

# Copy Built Frontend from Stage 1 to Django directory
# We assume 'vite build' outputs to 'lingleap-frontend/dist'
COPY --from=frontend-builder /app/frontend/dist ./lingleap-frontend/dist

# Collect Static files (mixes Django admin CSS with React assets)
# We set a dummy secret key just for the build process
RUN SECRET_KEY=build_secret python manage.py collectstatic --noinput

# Run Gunicorn
# Bind to $PORT (required by Cloud Run)
CMD exec gunicorn backend.wsgi:application --bind 0.0.0.0:$PORT --workers 2 --threads 8