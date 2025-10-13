// const express = require('express');
// const cors =  require('cors');
// const app = express();
// const port = 3000;
// const Database = require('better-sqlite3')

// const db = new Database('project3.db')
// db.exec(`
//   CREATE TABLE IF NOT EXISTS users (
//     id INTEGER PRIMARY KEY AUTOINCREMENT,
//     name TEXT UNIQUE NOT NULL
//   );

//   CREATE TABLE IF NOT EXISTS sessions (
//     id INTEGER PRIMARY KEY AUTOINCREMENT,
//     name TEXT NOT NULL,
//     category TEXT,
//     description TEXT,
//     location TEXT,
//     date TEXT,
//     time TEXT,
//     maxParticipants INTEGER,
//     managementCode TEXT,
//     isPublic INTEGER DEFAULT 1  -- 1 = public, 0 = private
//   );

//   CREATE TABLE IF NOT EXISTS attendances (
//     id INTEGER PRIMARY KEY AUTOINCREMENT,
//     user_id INTEGER,
//     session_id INTEGER,
//     attendanceCode TEXT,
//     UNIQUE(user_id, session_id),
//     FOREIGN KEY(user_id) REFERENCES users(id),
//     FOREIGN KEY(session_id) REFERENCES sessions(id)
//   );`)

// app.use(cors());
// app.use(express.json());

// const session =[{
//     id: 1,
//     category: 'Sport',
//     description: 'Join us for a fun game of football!',
//     name: 'Football',
//     location : 'Sixth Arena',
//     time:'10:00 AM - 12:00 PM',
//     date:'2025-10-15',
//     maxParticipants: 10,
//     isPublic: 1
// },{
//     id: 2,
//     category: 'Music',
//     description: 'Learn to play the guitar with our expert instructors.',
//     name: 'Guitar Lessons',
//     location : 'Music Hall',
//     time:'2:00 PM - 4:00 PM',
//     date:'2025-10-16',
//     maxParticipants: 10,
//     isPublic: 1
// },{
//     id: 3,
//     category: 'Art',
//     description: 'Explore your creativity in our painting class.',
//     name: 'Painting Class',
//     location : 'Art Studio',
//     time:'1:00 PM - 3:00 PM',
//     date:'2025-10-17',
//     maxParticipants: 10,
//     isPublic: 1

// },{
//     id: 4,
//     category: 'Study',
//     description: 'Enhance your Java skills in our workshop.',
//     name: 'Java Workshop',
//     location : 'Room 101',
//     time:'9:00 AM - 11:00 AM',
//     date:'2025-10-18',
//     maxParticipants: 10,
//     isPublic: 1
// }   
// ];
// // this is used to insert if session does not exist
// const insertSession = db.prepare(`
//   INSERT OR IGNORE INTO sessions (id, name, category, description, location, date, time, maxParticipants,isPublic)
//   VALUES (?, ?, ?, ?, ?, ?, ?, ?,?)
// `);
// session.forEach(s=>{
// insertSession.run(
//   s.id,
//   s.name,
//   s.category,
//   s.description,
//   s.location,
//   s.date,
//   s.time,
//   s.maxParticipants,
//   s.isPublic
// )})

// app.get('/', (req, res)=>{
//     res.send('Welcome to the session backend service!');

// })
// app.get('/sessions', (req, res)=>{
//     const currentSessions= db.prepare(`SELECT * FROM sessions`).all();
//     res.json(currentSessions);
// });
// app.post('/sessions',(req,res)=>{
//     const {name,
//     category,
//     description,
//     location,
//     date,
//     time,
//     maxParticipants,isPublic}=req.body;
//      // Generate management code only for private sessions
//   let managementCode = null;
//   if (isPublic === 0 || isPublic === "0") {
//     // Generate a random 8-character code
//     managementCode = Math.random().toString(36).slice(2, 8).toUpperCase();
//   }
//     const insertNewSession= db.prepare(`
//         INSERT INTO sessions ( name, category, description, location, date, time, maxParticipants, isPublic,managementCode) 
//         VALUES(?, ?, ?, ?, ?, ?, ?, ?,?)`)
//     const result= insertNewSession.run(
//         name,
//         category,
//         description,
//         location,
//         date,
//         time,
//         maxParticipants,
//         isPublic,
//         managementCode
//     )
    
//     res.json({managementCode})
//     console.log(result)

// });
// const users=[{id:1, name: 'Alice Johnson'},
//     {id:2, name: 'John Smith '},
//     {id:3, name: 'John Doe'},
//     {id:4, name: 'Wannabe Johnson'}
// ]
// const insertUsers=db.prepare(`INSERT OR IGNORE INTO users(id, name) VALUES (?, ?)`)
// users.forEach(u=>{insertUsers.run(
//     u.id,
//     u.name

// )})


// app.get('/users',(req,res)=>{
//     const existingUsers=db.prepare(`SELECT * FROM users`).all()

//     res.json(existingUsers);
//     console.log(existingUsers)
// })
// app.post('/users', (req,res)=>{
// const {name}=req.body
// const insertNewUsers= db.prepare(`INSERT INTO users(name) VALUES(?)`)
// const newUserResult=insertNewUsers.run(
//     name
// )
// res.status(201).send('new user added successfully')
// })
// app.get("/sessions/:id/attend" , (req,res)=>{
//     const sessionId=parseInt(req.params.id)
//     const attendees=db.prepare(`SELECT COUNT(*) AS attending_users FROM attendances where session_id=? `).get(sessionId)
//     res.json({sessionId:sessionId, attending_users: attendees.attending_users})

// })
// app.get('/sessions/private/:mnC', (req, res) => {
//   const mnC = req.params.mnC;
//   const privateSession = db
//     .prepare(`SELECT * FROM sessions WHERE managementCode = ? AND isPublic = 0`)
//     .get(mnC);

//   if (!privateSession) {
//     return res.status(404).json({ message: 'Private session not found' });
//   }

//   res.json(privateSession);
// });



// app.get('/sessions/:id', (req, res) => {
//   const sessionId = parseInt(req.params.id);
//   const session = db.prepare('SELECT * FROM sessions WHERE id = ?').get(sessionId);
//   if (!session) {
//     return res.status(404).json({ message: 'Session not found' });
//   }
//   res.json(session);
// });
// app.post('/sessions/:id/attend', (req, res) => {
//   const sessionId = parseInt(req.params.id);
//   const { name } = req.body;

//   if (!name|| !name.trim()) {
//     return res.status(400).json({ message: 'userName is required' });
//   }

//   // 1️⃣ Check if session exists
//   const session = db.prepare('SELECT * FROM sessions WHERE id = ?').get(sessionId);
//   if (!session) {
//     return res.status(404).json({ message: 'Session not found' });
//   }

//   // 2️⃣ Check if user exists, create if not
//   let user = db.prepare('SELECT * FROM users WHERE name = ?').get(name.trim());
//   if (!user) {
//     const info = db.prepare('INSERT INTO users (name) VALUES (?)').run(name.trim());
//     user = { id: info.lastInsertRowid, name: name.trim() };
//   }

//   const attendanceCode=Math.random().toString(36).slice(2,8).toUpperCase();


//   // 3️⃣ Add attendance (ignore duplicates)
//   const insertAttendance = db.prepare('INSERT OR IGNORE INTO attendances (user_id, session_id,attendanceCode) VALUES (?, ?,?)');
//   insertAttendance.run(user.id, sessionId,attendanceCode);

  
//   // 4️⃣ Respond to frontend
//   res.json({ message: `${user.name} is now attending ${session.name}`,
//              attendanceCode
//    });
// });

// app.delete('/attendance/:code', (req, res) => {
//   const { code } = req.params;

//   const attendance = db.prepare('DELETE FROM attendances WHERE attendanceCode = ?').run(code);

//   if (attendance.changes > 0) {
//     res.json({ message: 'Attendance removed successfully' });
//   } else {
//     res.status(404).json({ message: 'Attendance not found or invalid code' });
//   }
// });



// app.listen(port,()=>{
//     console.log(`Session backend service listening at http://localhost:${port}`);
// });

const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { pool, createTablesIfNotExists } = require('./config/database');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// ---------------------------
// Sample Data (Seed Sessions + Users)
// ---------------------------
const sampleSessions = [
  {
    category: 'Sport',
    description: 'Join us for a fun game of football!',
    name: 'Football',
    location: 'Sixth Arena',
    time: '10:00 AM - 12:00 PM',
    date: '2025-10-15',
    maxParticipants: 10,
    isPublic: 1
  },
  {
    category: 'Music',
    description: 'Learn to play the guitar with our expert instructors.',
    name: 'Guitar Lessons',
    location: 'Music Hall',
    time: '2:00 PM - 4:00 PM',
    date: '2025-10-16',
    maxParticipants: 10,
    isPublic: 1
  },
  {
    category: 'Art',
    description: 'Explore your creativity in our painting class.',
    name: 'Painting Class',
    location: 'Art Studio',
    time: '1:00 PM - 3:00 PM',
    date: '2025-10-17',
    maxParticipants: 10,
    isPublic: 1
  },
  {
    category: 'Study',
    description: 'Enhance your Java skills in our workshop.',
    name: 'Java Workshop',
    location: 'Room 101',
    time: '9:00 AM - 11:00 AM',
    date: '2025-10-18',
    maxParticipants: 10,
    isPublic: 1
  }
];

const sampleUsers = [
  { name: 'Alice Johnson' },
  { name: 'John Smith' },
  { name: 'John Doe' },
  { name: 'Wannabe Johnson' }
];
// async function seedData() {
//   // Sessions: Use a unique constraint on (name, date, time)
//   const insertSessionQuery = `
//     INSERT INTO sessions 
//       (name, category, description, location, date, time, maxParticipants, isPublic)
//     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
//     ON CONFLICT (name, date, time) DO NOTHING`;

//   // Loop through sample sessions
//   for (const s of sampleSessions) {
//     try {
//       // Skip any session with missing required fields
//       if (!s.name || !s.category || !s.date || !s.time) {
//         console.warn('Skipping session due to missing required fields:', s);
//         continue;
//       }

//       await pool.query(insertSessionQuery, [
//         s.name,
//         s.category,
//         s.description || '',
//         s.location || '',
//         s.date,
//         s.time,
//         s.maxParticipants || 0,
//         s.isPublic // keep as-is (1/0)
//       ]);
//     } catch (err) {
//       console.error('Error inserting session:', s, err.message);
//     }
//   }

//   // Users: unique constraint on name
//   const insertUserQuery = `
//     INSERT INTO users (name)
//     VALUES ($1)
//     ON CONFLICT (name) DO NOTHING`;

//   for (const u of sampleUsers) {
//     try {
//       if (!u.name) {
//         console.warn('Skipping user with missing name:', u);
//         continue;
//       }
//       await pool.query(insertUserQuery, [u.name]);
//     } catch (err) {
//       console.error('Error inserting user:', u, err.message);
//     }
//   }
// }
// ---------------------------
// API ROUTES
// ---------------------------

// Health check
app.get('/', (req, res) => {
  res.send('✅ Azure PostgreSQL Session Backend is running!');
});

// Get all sessions
app.get('/sessions', async (req, res) => {
  const result = await pool.query('SELECT * FROM sessions ORDER BY id ASC');
  const sessions = result.rows.map(s => ({
    id: s.id,
    name: s.name,
    category: s.category,
    description: s.description,
    location: s.location,
    date: s.date,
    time: s.time,
    maxParticipants: s.maxparticipants,   // camelCase
    managementCode: s.managementcode,     // camelCase
    isPublic: s.ispublic                  // camelCase
  }));
  res.json(sessions);
});

// Get single session
app.get('/sessions/:id', async (req, res) => {
  const { id } = req.params;
  const result = await pool.query('SELECT * FROM sessions WHERE id = $1', [id]);
  if (result.rowCount === 0) return res.status(404).json({ message: 'Session not found' });

  const s = result.rows[0];
  const session = {
    id: s.id,
    name: s.name,
    category: s.category,
    description: s.description,
    location: s.location,
    date: s.date,
    time: s.time,
    maxParticipants: s.maxparticipants,
    managementCode: s.managementcode,
    isPublic: s.ispublic
  };

  res.json(session);
});
// Create a new session
app.post('/sessions', async (req, res) => {
  try {
    const { name, category, description, location, date, time, maxParticipants, isPublic } = req.body;

    // Ensure isPublic is a number (0 or 1)
    const isPublicNum = Number(isPublic);
    let managementCode = null;

    // Generate management code if session is private
    if (isPublicNum === 0) {
      managementCode = Math.random().toString(36).slice(2, 8).toUpperCase();
    }

    console.log('Creating session with:', { name, isPublic: isPublicNum, managementCode });

    // Insert into DB
    const result = await pool.query(
      `INSERT INTO sessions
        (name, category, description, location, date, time, maxParticipants, isPublic, managementCode)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING *`,
      [name, category, description, location, date, time, maxParticipants, isPublicNum, managementCode]
    );

    const row = result.rows[0];

    // Return camelCase keys for frontend
    res.status(201).json({
      message: 'Session created',
      data: {
        id: row.id,
        name: row.name,
        category: row.category,
        description: row.description,
        location: row.location,
        date: row.date,
        time: row.time,
        maxParticipants: row.maxparticipants,
        managementCode: row.managementcode,
        isPublic: row.ispublic
      }
    });
  } catch (err) {
    console.error('Error creating session:', err);
    res.status(500).json({ message: 'Failed to create session' });
  }
});


// Get private session by management code
app.get('/sessions/private/:mnC', async (req, res) => {
  const { mnC } = req.params;
  const result = await pool.query(
    'SELECT * FROM sessions WHERE managementCode = $1 AND isPublic = 0',
    [mnC]
  );
  if (result.rowCount === 0) return res.status(404).json({ message: 'Private session not found' });
  res.json(result.rows[0]);
});

// Get users
app.get('/users', async (req, res) => {
  const result = await pool.query('SELECT * FROM users ORDER BY id ASC');
  res.json(result.rows);
});

// Create new user
app.post('/users', async (req, res) => {
  const { name } = req.body;
  await pool.query('INSERT INTO users (name) VALUES ($1) ON CONFLICT DO NOTHING', [name]);
  res.status(201).json({ message: 'User added successfully' });
});

// Get attendance count for a session
app.get('/sessions/:id/attend', async (req, res) => {
  const { id } = req.params;
  const result = await pool.query('SELECT COUNT(*) AS attending_users FROM attendances WHERE session_id = $1', [id]);
  res.json({ sessionId: id, attending_users: parseInt(result.rows[0].attending_users) });
});

// Attend a session
app.post('/sessions/:id/attend', async (req, res) => {
  const sessionId = parseInt(req.params.id);
  const { name } = req.body;

  if (!name || !name.trim()) {
    return res.status(400).json({ message: 'User name is required' });
  }

  // Check if session exists
  const session = await pool.query('SELECT * FROM sessions WHERE id = $1', [sessionId]);
  if (session.rowCount === 0) return res.status(404).json({ message: 'Session not found' });

  // Check if user exists or create
  let user = await pool.query('SELECT * FROM users WHERE name = $1', [name.trim()]);
  if (user.rowCount === 0) {
    user = await pool.query('INSERT INTO users (name) VALUES ($1) RETURNING *', [name.trim()]);
  }

  const userId = user.rows[0].id;
  const attendanceCode = Math.random().toString(36).slice(2, 8).toUpperCase();

  await pool.query(
    'INSERT INTO attendances (user_id, session_id, attendanceCode) VALUES ($1, $2, $3) ON CONFLICT DO NOTHING',
    [userId, sessionId, attendanceCode]
  );

  res.json({ message: `${name} is now attending ${session.rows[0].name}`, attendanceCode });
});

// Remove attendance
app.delete('/attendance/:code', async (req, res) => {
  const { code } = req.params;
  const result = await pool.query('DELETE FROM attendances WHERE attendanceCode = $1', [code]);
  if (result.rowCount > 0) res.json({ message: 'Attendance removed successfully' });
  else res.status(404).json({ message: 'Attendance not found or invalid code' });
});

// ---------------------------
// Start server
// ---------------------------
async function startServer() {
  await createTablesIfNotExists();
  app.listen(port, () => console.log(`🚀 Server running on port ${port}`));
}

startServer();
