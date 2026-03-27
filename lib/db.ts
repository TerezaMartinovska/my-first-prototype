import { createClient } from "@libsql/client"
import { drizzle } from "drizzle-orm/libsql"
import * as schema from "@/db/schema"

// TURSO_DATABASE_URL = "file:./dev.db"          (local dev)
// TURSO_DATABASE_URL = "libsql://..."            (Turso cloud)
// TURSO_AUTH_TOKEN   = undefined                 (local dev, not required)
// TURSO_AUTH_TOKEN   = "eyJ..."                  (Turso cloud)

const client = createClient({
  url: process.env.TURSO_DATABASE_URL!,
  authToken: process.env.TURSO_AUTH_TOKEN,
})

export const db = drizzle(client, { schema })
