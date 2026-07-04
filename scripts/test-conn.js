const { MongoClient } = require('mongodb');
require('dotenv').config();

const url = process.env.DATABASE_URL || 'mongodb+srv://crm:password1234@cluster0.8fj0dmj.mongodb.net/Bytzon?appName=Cluster0';

async function main() {
  console.log('Connecting to database:', url.replace(/:([^@]+)@/, ':****@'));
  const client = new MongoClient(url);
  try {
    await client.connect();
    console.log('Successfully connected to MongoDB Atlas!');
    const dbs = await client.db().admin().listDatabases();
    console.log('Databases:', dbs.databases.map(d => d.name));
  } catch (err) {
    console.error('Connection failed with error:', err);
  } finally {
    await client.close();
  }
}

main();
