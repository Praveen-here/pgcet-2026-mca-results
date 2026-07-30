import { MongoClient, type Db } from "mongodb";

const DB_NAME = "pgcet-2026-mca-results";

const uri = process.env.MONGODB_URI;
if (!uri) {
  throw new Error("MONGODB_URI environment variable is not set");
}

// Serverless functions can be invoked frequently and briefly, so the
// MongoClient (and its connection pool) must be cached across invocations
// on the same warm instance instead of reconnecting every request — the
// module-level global survives between calls on a warm lambda/function.
declare global {
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

let clientPromise: Promise<MongoClient>;

if (process.env.NODE_ENV === "development") {
  if (!global._mongoClientPromise) {
    global._mongoClientPromise = new MongoClient(uri).connect();
  }
  clientPromise = global._mongoClientPromise;
} else {
  clientPromise = new MongoClient(uri).connect();
}

export async function getDb(): Promise<Db> {
  const client = await clientPromise;
  return client.db(DB_NAME);
}
