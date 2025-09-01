import { NextRequest, NextResponse } from 'next/server';
import db from '../../../lib/db';
import { writeFile } from 'fs/promises';
import path from 'path';

export async function POST(request) {
  try {
    const formData = await request.formData();
    const name = formData.get('name');
    const address = formData.get('address');
    const city = formData.get('city');
    const state = formData.get('state');
    const contact = formData.get('contact');
    const email_id = formData.get('email_id');
    const image = formData.get('image');

    let imagePath = null;
    
    if (image && image.size > 0) {
      const bytes = await image.arrayBuffer();
      const buffer = Buffer.from(bytes);
      
      const filename = `${Date.now()}-${image.name}`;
      const filepath = path.join(process.cwd(), 'public/schoolImages', filename);
      
      await writeFile(filepath, buffer);
      imagePath = `/schoolImages/${filename}`;
    }

    const [result] = await db.execute(
      'INSERT INTO schools (name, address, city, state, contact, image, email_id) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [name, address, city, state, contact, imagePath, email_id]
    );

    return NextResponse.json({ success: true, id: result.insertId });
  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json({ error: 'Failed to add school' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const [rows] = await db.execute('SELECT * FROM schools ORDER BY id DESC');
    return NextResponse.json(Array.isArray(rows) ? rows : []);
  } catch (error) {
    console.error('Database Error:', error);
    return NextResponse.json([], { status: 200 });
  }
}