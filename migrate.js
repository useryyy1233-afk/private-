const path = require('path');
const Database = require('better-sqlite3');

const db = new Database(path.join(__dirname, 'data.db'));

const newCols = [
  'can_manage_balance INTEGER DEFAULT 0',
  'can_add_admin INTEGER DEFAULT 0',
  'can_view_support_tickets INTEGER DEFAULT 0',
  'can_view_recharge_tickets INTEGER DEFAULT 0',
];

for (const col of newCols) {
  const name = col.split(' ')[0];
  try {
    db.prepare(`ALTER TABLE admins ADD COLUMN ${col}`).run();
    console.log(`✅ Added: ${name}`);
  } catch (e) {
    console.log(`⏭️  Already exists: ${name}`);
  }
}

console.log('\n✅ Migration done!');
db.close();
