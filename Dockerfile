# Step 1: Build the Angular app
FROM node:20-alpine AS build

WORKDIR /app

# Copy dependency files first (for Docker cache)
COPY package*.json ./

# Install dependencies
RUN npm install --force

# Copy the rest of the app
COPY . .

# Build the Angular app
RUN npm run build --prod

# Step 2: Serve the app with Nginx
FROM nginx:alpine

# Copy the compiled Angular app from the build stage
COPY --from=build /app/dist/devices /usr/share/nginx/html

# Expose port 80 for web traffic
EXPOSE 80

# Start Nginx in the foreground
CMD ["nginx", "-g", "daemon off;"]
