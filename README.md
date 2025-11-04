# IndiaMART Automation System

Complete automation system for IndiaMART product management with automatic product adding and bulk operations.

## Features

- ✅ **Single Product Add** - Manual product entry with complete details
- ✅ **Bulk Upload** - CSV-based bulk product upload
- ✅ **Product Management** - View, search, and delete products
- ✅ **Automation Panel** - Automatic product fetching and adding
- ✅ **Scheduled Operations** - Configure auto-add intervals
- ✅ **Multi-source Support** - CSV, API, and web scraping
- ✅ **Real-time Status** - Monitor automation progress

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Production Build

```bash
npm run build
npm start
```

## Usage

1. **Add Products Manually** - Use the form to add individual products
2. **Bulk Upload** - Upload multiple products via CSV
3. **View Products** - Browse and manage all products
4. **Setup Automation** - Configure automatic product fetching

## CSV Format

```csv
name,price,unit,minOrder,category,brand,description,hsn,gst,images
Product Name,299,Piece,100,Category,Brand,Description,HSN,18,image_url
```

## Tech Stack

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- File-based storage

## Deployment

Deploy to Vercel:

```bash
vercel deploy --prod
```

## License

MIT
