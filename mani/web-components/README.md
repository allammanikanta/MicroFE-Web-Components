# Micro Frontends with Webpack Module Federation

A learning project demonstrating micro frontends architecture using Webpack Module Federation.

## 🏗️ Architecture

- **Container** (Host): Main application that consumes micro frontends
- **Product List** (Remote): Micro frontend for displaying products
- **Shopping Cart** (Remote): Micro frontend for shopping cart functionality

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

# Install dependencies for all apps
npm run install:all### Development

# Start all apps concurrently
npm run dev

# Or start individually:
npm run start:container      # Port 3000
npm run start:product-list   # Port 3001
npm run start:shopping-cart  # Port 3002### Build

cd container && npm run build
cd product-list && npm run build
cd shopping-cart && npm run build## 📦 Deployment

### Vercel Deployment

This project is configured for Vercel deployment with three separate projects:

1. **Product List**: Deploy `product-list/` directory
2. **Shopping Cart**: Deploy `shopping-cart/` directory
3. **Container**: Deploy `container/` directory

#### Deployment Steps:

1. Deploy Product List first:
   - Go to Vercel Dashboard
   - Import project from GitHub
   - Set Root Directory to `product-list`
   - Deploy

2. Deploy Shopping Cart:
   - Create new project in Vercel
   - Set Root Directory to `shopping-cart`
   - Deploy

3. Deploy Container (after getting URLs from steps 1 & 2):
   - Create new project in Vercel
   - Set Root Directory to `container`
   - Add Environment Variables:
     - `PRODUCT_LIST_URL`: Your Product List Vercel URL
     - `SHOPPING_CART_URL`: Your Shopping Cart Vercel URL
   - Deploy

## 🔧 Environment Variables

### Container App

- `PRODUCT_LIST_URL`: URL of Product List micro frontend (default: http://localhost:3001)
- `SHOPPING_CART_URL`: URL of Shopping Cart micro frontend (default: http://localhost:3002)
- `NODE_ENV`: Set to `production` for production builds

## 📁 Project Structure
