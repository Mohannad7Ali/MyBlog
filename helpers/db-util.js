import { MongoClient } from "mongodb";

const URI = "mongodb://localhost:27017";
const DB_NAME = "nextjs_events_db";

let client;
let clientPromise;

/**
 * Connection Handling for Next.js
 * In development, we use a global variable to preserve the value
 * across module reloads caused by HMR (Hot Module Replacement).
 */
if (process.env.NODE_ENV === "development") {
  // In development mode, use a global variable so that the value
  // is preserved across module reloads caused by HMR (Hot Module Replacement).
  if (!global._mongoClientPromise) {
    client = new MongoClient(URI);
    global._mongoClientPromise = client.connect();
  }
  clientPromise = global._mongoClientPromise;
} else {
  // In production mode, it's best to not use a global variable.
  client = new MongoClient(URI);
  clientPromise = client.connect();
}

/**
 * Connects to the database and returns the DB instance.
 * This helper ensures we reuse the existing connection.
 */
export async function connectToDatabase() {
  try {
    const client = await clientPromise;
    const db = client.db(DB_NAME);
    return { client, db };
  } catch (error) {
    console.log("Error in connect to database :", error);
  }
}

/**
 * Helper: Insert Data
 * Accepts a single object or an array of objects.
 * * @param {string} collectionName - The name of the collection
 * @param {Object|Array} data - The data to insert
 */
export async function insertData(collectionName, data, db) {
  const collection = db.collection(collectionName);

  try {
    if (Array.isArray(data)) {
      const result = await collection.insertMany(data);
      console.log(
        `Inserted ${result.insertedCount} documents into ${collectionName}`
      );
      return result; // Returns { acknowledged: true, insertedIds: { ... } }
    } else {
      const result = await collection.insertOne(data);
      console.log(
        `Inserted document into ${collectionName} with ID: ${result.insertedId}`
      );
      return result; // Returns { acknowledged: true, insertedId: ... }
    }
  } catch (error) {
    console.error("Error inserting data:", error);
    throw new Error("Failed to insert data");
  }
}

/**
 * Helper: Get Data
 * Fetches documents based on a query.
 * * @param {string} collectionName - The name of the collection
 * @param {Object} query - The MongoDB query object (default: {})
 * @param {Object} options - Options like sorting, limit, etc.
 */
export async function getData(collectionName, query = {}, options = {}) {
  const { db } = await connectToDatabase();
  const collection = db.collection(collectionName);

  try {
    // Convert cursor to array
    // You might want to add .limit() or .sort() here based on options
    const documents = await collection.find(query, options).toArray();
    console.log(`Found ${documents.length} documents in ${collectionName}`);
    return documents; // Returns simple array of objects
  } catch (error) {
    console.error("Error fetching data:", error);
    throw new Error("Failed to fetch data");
  }
}

/* --- Usage Example (inside a Next.js API Route) ---

   import { insertData, getData } from '../../lib/mongoClient';

   export default async function handler(req, res) {
     if (req.method === 'POST') {
       const result = await insertData('users', req.body);
       res.status(201).json(result);
     } else if (req.method === 'GET') {
       const users = await getData('users', {});
       res.status(200).json(users);
     }
   }
*/
