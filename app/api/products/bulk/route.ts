import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data');
const PRODUCTS_FILE = path.join(DATA_DIR, 'products.json');

async function ensureDataDir() {
  try {
    await fs.access(DATA_DIR);
  } catch {
    await fs.mkdir(DATA_DIR, { recursive: true });
  }
}

async function readProducts() {
  try {
    const data = await fs.readFile(PRODUCTS_FILE, 'utf-8');
    return JSON.parse(data);
  } catch {
    return [];
  }
}

async function writeProducts(products: any[]) {
  await ensureDataDir();
  await fs.writeFile(PRODUCTS_FILE, JSON.stringify(products, null, 2));
}

function parseCSV(csvData: string) {
  const lines = csvData.trim().split('\n');
  if (lines.length < 2) return [];

  const headers = lines[0].split(',').map(h => h.trim());
  const products = [];

  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(',').map(v => v.trim());
    const product: any = {};

    headers.forEach((header, index) => {
      product[header] = values[index] || '';
    });

    products.push(product);
  }

  return products;
}

export async function POST(request: NextRequest) {
  try {
    const { csvData } = await request.json();

    if (!csvData) {
      return NextResponse.json({ error: 'CSV data required' }, { status: 400 });
    }

    const parsedProducts = parseCSV(csvData);
    const existingProducts = await readProducts();

    let successCount = 0;
    let failedCount = 0;

    for (const product of parsedProducts) {
      try {
        if (!product.name || !product.price || !product.description) {
          failedCount++;
          continue;
        }

        const newProduct = {
          id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
          name: product.name,
          price: parseFloat(product.price),
          unit: product.unit || 'Piece',
          minOrder: parseInt(product.minOrder) || 1,
          description: product.description,
          category: product.category || '',
          brand: product.brand || '',
          hsn: product.hsn || '',
          gst: product.gst || '18',
          images: product.images ? product.images.split(',').map((img: string) => img.trim()) : [],
          createdAt: new Date().toISOString(),
        };

        existingProducts.push(newProduct);
        successCount++;

        // Small delay to ensure unique IDs
        await new Promise(resolve => setTimeout(resolve, 10));
      } catch {
        failedCount++;
      }
    }

    await writeProducts(existingProducts);

    return NextResponse.json({ success: successCount, failed: failedCount });
  } catch (error) {
    return NextResponse.json({ error: 'Bulk upload failed' }, { status: 500 });
  }
}
