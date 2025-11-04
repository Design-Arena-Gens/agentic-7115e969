import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data');
const AUTOMATION_FILE = path.join(DATA_DIR, 'automation.json');

async function ensureDataDir() {
  try {
    await fs.access(DATA_DIR);
  } catch {
    await fs.mkdir(DATA_DIR, { recursive: true });
  }
}

export async function POST(request: NextRequest) {
  try {
    const { interval, sourceUrl } = await request.json();

    if (!sourceUrl) {
      return NextResponse.json({ error: 'Source URL required' }, { status: 400 });
    }

    const config = {
      enabled: true,
      interval: interval || 60,
      sourceUrl,
      lastRun: null,
      totalAdded: 0,
      startedAt: new Date().toISOString(),
    };

    await ensureDataDir();
    await fs.writeFile(AUTOMATION_FILE, JSON.stringify(config, null, 2));

    return NextResponse.json({ success: true, config });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to start automation' }, { status: 500 });
  }
}
