const { MongoClient } = require('mongodb');
require('dotenv').config();

async function seed() {
  const client = new MongoClient(process.env.MONGODB_URI);
  await client.connect();
  const db = client.db('portfolio');
  await db.collection('projects').insertMany([
    { title: 'Portfolio App', description: 'Full stack demo project', createdAt: new Date() },
    { title: 'BB Brewery', description: 'Solo backend project', createdAt: new Date() }
  ]);
  console.log('✅ Seed data inserted');
  await client.close();
}

seed().catch(console.error);
