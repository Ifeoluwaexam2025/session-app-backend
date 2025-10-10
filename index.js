const express = require('express');
const cors =  require('cors');
const app = express();
const port = 3000;
const Database = require('better-sqlite3')

const db = new Database('project.db')
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT UNIQUE NOT NULL
  );

  CREATE TABLE IF NOT EXISTS sessions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    category TEXT,
    description TEXT,
    location TEXT,
    date TEXT,
    time TEXT,
    maxParticipants INTEGER,
    isPublic INTEGER DEFAULT 1  -- 1 = public, 0 = private
  );

  CREATE TABLE IF NOT EXISTS attendances (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    session_id INTEGER,
    UNIQUE(user_id, session_id),
    FOREIGN KEY(user_id) REFERENCES users(id),
    FOREIGN KEY(session_id) REFERENCES sessions(id)
  );`)

app.use(cors());
app.use(express.json());

const session =[{
    id: 1,
    category: 'Sport',
    description: 'Join us for a fun game of football!',
    name: 'Football',
    location : 'Sixth Arena',
    time:'10:00 AM - 12:00 PM',
    date:'2025-10-15',
    maxParticipants: 10,
    isPublic: 1
},{
    id: 2,
    category: 'Music',
    description: 'Learn to play the guitar with our expert instructors.',
    name: 'Guitar Lessons',
    location : 'Music Hall',
    time:'2:00 PM - 4:00 PM',
    date:'2025-10-16',
    maxParticipants: 10,
    isPublic: 1
},{
    id: 3,
    category: 'Art',
    description: 'Explore your creativity in our painting class.',
    name: 'Painting Class',
    location : 'Art Studio',
    time:'1:00 PM - 3:00 PM',
    date:'2025-10-17',
    maxParticipants: 10,
    isPublic: 1

},{
    id: 4,
    category: 'Study',
    description: 'Enhance your Java skills in our workshop.',
    name: 'Java Workshop',
    location : 'Room 101',
    time:'9:00 AM - 11:00 AM',
    date:'2025-10-18',
    maxParticipants: 10,
    isPublic: 1
}   
];
// this is used to insert if session does not exist
const insertSession = db.prepare(`
  INSERT OR IGNORE INTO sessions (id, name, category, description, location, date, time, maxParticipants,isPublic)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?,?)
`);
session.forEach(s=>{
insertSession.run(
  s.id,
  s.name,
  s.category,
  s.description,
  s.location,
  s.date,
  s.time,
  s.maxParticipants,
  s.isPublic
)})

app.get('/', (req, res)=>{
    res.send('Welcome to the session backend service!');

})
app.get('/sessions', (req, res)=>{
    const currentSessions= db.prepare(`SELECT * FROM sessions`).all();
    res.json(currentSessions);
});
app.post('/sessions',(req,res)=>{
    const {name,
    category,
    description,
    location,
    date,
    time,
    maxParticipants,isPublic}=req.body;
    const insertNewSession= db.prepare(`
        INSERT INTO sessions ( name, category, description, location, date, time, maxParticipants, isPublic) 
        VALUES(?, ?, ?, ?, ?, ?, ?, ?)`)
    const result= insertNewSession.run(
        name,
        category,
        description,
        location,
        date,
        time,
        maxParticipants,
        isPublic
    )
    res.send('New Session created successfully.')
    console.log(result)

});
const users=[{id:1, name: 'Alice Johnson'},
    {id:2, name: 'John Smith '},
    {id:3, name: 'John Doe'},
    {id:4, name: 'Wannabe Johnson'}
]
const insertUsers=db.prepare(`INSERT OR IGNORE INTO users(id, name) VALUES (?, ?)`)
users.forEach(u=>{insertUsers.run(
    u.id,
    u.name

)})


app.get('/users',(req,res)=>{
    const existingUsers=db.prepare(`SELECT * FROM users`).all()

    res.json(existingUsers);
    console.log(existingUsers)
})
app.post('/users', (req,res)=>{
const {name}=req.body
const insertNewUsers= db.prepare(`INSERT INTO users(name) VALUES(?)`)
const newUserResult=insertNewUsers.run(
    name
)
res.status(201).send('new user added successfully')
})
app.get("/sessions/:id/attend" , (req,res)=>{
    const sessionId=parseInt(req.params.id)
    const attendees=db.prepare(`SELECT COUNT(*) AS attending_users FROM attendances where session_id=? `).get(sessionId)
    res.json({sessionId:sessionId, attending_users: attendees.attending_users})

})

// Example for Express.js
app.get('/sessions/:id', (req, res) => {
  const sessionId = parseInt(req.params.id);
  const session = db.prepare('SELECT * FROM sessions WHERE id = ?').get(sessionId);
  if (!session) {
    return res.status(404).json({ message: 'Session not found' });
  }
  res.json(session);
});
app.post('/sessions/:id/attend', (req, res) => {
  const sessionId = parseInt(req.params.id);
  const { name } = req.body;

  if (!name|| !name.trim()) {
    return res.status(400).json({ message: 'userName is required' });
  }

  // 1️⃣ Check if session exists
  const session = db.prepare('SELECT * FROM sessions WHERE id = ?').get(sessionId);
  if (!session) {
    return res.status(404).json({ message: 'Session not found' });
  }

  // 2️⃣ Check if user exists, create if not
  let user = db.prepare('SELECT * FROM users WHERE name = ?').get(name.trim());
  if (!user) {
    const info = db.prepare('INSERT INTO users (name) VALUES (?)').run(name.trim());
    user = { id: info.lastInsertRowid, name: name.trim() };
  }

  // 3️⃣ Add attendance (ignore duplicates)
  const insertAttendance = db.prepare('INSERT OR IGNORE INTO attendances (user_id, session_id) VALUES (?, ?)');
  insertAttendance.run(user.id, sessionId);

  // 4️⃣ Respond to frontend
  res.json({ message: `${user.name} is now attending ${session.name}` });
});

app.listen(port,()=>{
    console.log(`Session backend service listening at http://localhost:${port}`);
});