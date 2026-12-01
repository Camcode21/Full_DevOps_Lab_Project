import 'dotenv/config'
import { MongoClient } from 'mongodb'

let db

export async function connectToDb () {
  const uri = process.env.MONGO_URI

  if (!uri) {
    throw new Error('MONGO_URI is missing from .env')
  }

  const client = new MongoClient(uri)
  await client.connect()
  db = client.db()
  console.log(`Connected to MongoDB: ${db.databaseName}`)
}

export function getDb () {
  return db
}
