import Database from 'better-sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const db = new Database(join(__dirname, 'availability.db'));

// Create table
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    role TEXT NOT NULL,
    isAvailable BOOLEAN NOT NULL DEFAULT 0,
    lastUpdated DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// Check if we need to seed data
const count = db.prepare('SELECT COUNT(*) as count FROM users').get();

if (count.count === 0) {
  console.log('🌱 Seeding database with sample users...');
  
  const sampleUsers = [
    { name: 'Alice Johnson', email: 'alice@company.com', role: 'Frontend Developer', isAvailable: 1 },
    { name: 'Bob Smith', email: 'bob@company.com', role: 'Backend Developer', isAvailable: 1 },
    { name: 'Carol Williams', email: 'carol@company.com', role: 'UI/UX Designer', isAvailable: 0 },
    { name: 'David Brown', email: 'david@company.com', role: 'Product Manager', isAvailable: 1 },
    { name: 'Eva Davis', email: 'eva@company.com', role: 'DevOps Engineer', isAvailable: 0 },
    { name: 'Frank Miller', email: 'frank@company.com', role: 'QA Engineer', isAvailable: 1 },
    { name: 'Grace Lee', email: 'grace@company.com', role: 'Data Scientist', isAvailable: 1 },
    { name: 'Henry Wilson', email: 'henry@company.com', role: 'Tech Lead', isAvailable: 0 }
  ];

  const stmt = db.prepare(`
    INSERT INTO users (name, email, role, isAvailable) 
    VALUES (?, ?, ?, ?)
  `);

  for (const user of sampleUsers) {
    stmt.run(user.name, user.email, user.role, user.isAvailable);
  }

  console.log(`✅ Seeded ${sampleUsers.length} users`);
} else {
  console.log('✅ Database already contains data');
}

db.close();
console.log('🎉 Setup complete!');
