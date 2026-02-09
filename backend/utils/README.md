# Database Utilities

Utility scripts for managing the database.

## Available Scripts

### Clean Database
Drops all collections (articles, categories, users) to start fresh:

```bash
npm run clean:db
```

This will:
- Drop articles collection
- Drop categories collection
- Drop users collection
- Show helpful messages about what was cleaned

### Reset Database
Clean database and reseed with sample data in one command:

```bash
npm run reset:db
```

This will:
1. Clean all collections
2. Seed with sample data
3. Create test accounts

### Seed Database Only
Add sample data without cleaning first:

```bash
npm run seed
```

## When to Use

### Clean Database (`npm run clean:db`)
Use when you want to:
- Remove all existing data
- Fix database schema issues
- Start completely fresh
- Prepare for new seed data

### Reset Database (`npm run reset:db`)
Use when you want to:
- Quickly reset to default state
- Get fresh sample data
- Fix corrupted data
- Start development from scratch

### Seed Only (`npm run seed`)
Use when you want to:
- Add sample data to empty database
- Supplement existing data
- Create test accounts

## Test Accounts

After seeding, you'll have these accounts:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@newsai.com | admin123 |
| Editor | editor@newsai.com | editor123 |
| Reader | reader@newsai.com | reader123 |

## Sample Data Includes

- **Categories**: 10 categories (Politics, Sports, Technology, etc.)
- **Articles**: 5 sample articles with AI summaries
- **Users**: 3 test users with different roles

## Safety Notes

⚠️ **Warning**: These scripts will permanently delete data!

- Always backup important data before cleaning
- Never run in production without proper backups
- These are development utilities only

## Troubleshooting

### Connection Issues
```bash
# Make sure MongoDB is running
mongod

# Check your .env file has correct MONGODB_URI
```

### Permission Issues
```bash
# Make sure your MongoDB user has proper permissions
# Or use local MongoDB without authentication for development
```

### Already Running
If you get "Address already in use" error:
```bash
# Stop your backend server first
# Then run the database utilities
```

## Examples

### Fresh Start
```bash
# Complete reset with new data
npm run reset:db

# Start server
npm run dev
```

### Clean Slate
```bash
# Just clean, don't seed
npm run clean:db

# Manually add your own data via API
npm run dev
```

### Add Sample Data
```bash
# Database is empty, add samples
npm run seed
```

## File Location

The cleanup script is located at:
```
backend/utils/cleanDatabase.js
```

You can modify it to add custom cleanup logic or preserve specific collections.

