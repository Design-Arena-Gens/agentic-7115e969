import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data');
const AUTOMATION_FILE = path.join(DATA_DIR, 'automation.json');

export async function POST(request: NextRequest) {
  try {
    const data = await fs.readFile(AUTOMATION_FILE, 'utf-8');
    const config = JSON.parse(data);

    config.enabled = false;
    config.stoppedAt = new Date().toISOString();

    await fs.writeFile(AUTOMATION_FILE, JSON.stringify(config, null, 2));

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to stop automation' }, { status: 500 });
  }
}
