import session from "express-session";
import { ensureUsersTable } from "./db/ensureTable.js";
// Ensure users table exists in Neon on startup
ensureUsersTable().then(() => {
  console.log("✅ Users table ensured in Neon");
}).catch((err) => {
  console.error("❌ Error ensuring users table:", err);
});


import { loginUser } from "./middlewares/signIn.js";
// JWT login endpoint for personal authentication
import { registerOAuthUser } from "./middlewares/signIn.js";
// OAuth registration endpoint
import express from "express";
import cors from "cors";
import http from "http";
import { Server } from "socket.io";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));



app.post("/api/auth/oauth-register", async (req, res) => {
  try {
    const { name, email, provider, provider_id, gender } = req.body;
    if (!name || !email || !provider || !provider_id) {
      return res.status(400).json({ error: "Missing required fields" });
    }
    const user = await registerOAuthUser({ name, email, provider, provider_id, gender });
    res.status(200).json({ user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "Missing email or password" });
    }
    const result = await loginUser({ email, password });
    res.status(200).json(result);
  } catch (err) {
    res.status(401).json({ error: err.message });
  }
});


import {signupUser} from "./middlewares/signIn.js";

app.post("/api/auth/signup", async(req,res)=> {
  try{
    const {name, email, password, gender} = req.body;
       
    if (!name || !email || !password || !gender) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const user = await signupUser({ name, email, password, gender });

    res.status(201).json({
      message: "Signup successful. Please check your email for the magic link.",
      user,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  
  }
})

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    credentials: true,
  },
});

const rooms = new Map();

function getRandomColor(usedColors) {
  const palette = [
    "#ff4d4f",
    "#40a9ff",
    "#73d13d",
    "#ffa940",
    "#9254de",
    "#13c2c2",
    "#eb2f96",
    "#2f54eb",
    "#52c41a",
    "#fa541c",
    "#faad14",
    "#722ed1",
  ];
  return (
    palette.find((c) => !usedColors.has(c)) ||
    `hsl(${Math.floor(Math.random() * 360)}, 80%, 55%)`
  );
}

app.get("/api/room", (req, res) => {
  const roomId = Math.random().toString(36).slice(2, 11);
  const uniqueId = Math.random().toString(36).slice(2, 20);

  rooms.set(roomId, {
    admin: {
      name: "name from database",
      socketId: "",
      uniqueId: "guestid",
    },
    players: new Map(),
  });

  res.json({ roomId });
});

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  //----------------------------------------------------Room Joining---------------------------------------------------------------------------------
  socket.on("room:join", ({ roomId, iddd }) => {
    if (!roomId) return;

    const currentRoom = rooms.get(roomId);
    if (!currentRoom) {
      return socket.emit("error", { message: "Room not found" });
    }

    let nameFromDB = "Guest";

    if (currentRoom.admin.uniqueId === iddd) {
      currentRoom.admin.socketId = socket.id;
    }
    socket.data.roomId = roomId;

    socket.join(roomId);

    const usedColors = new Set(
      Array.from(currentRoom.players.values()).map((p) => p.color)
    );
    const color = getRandomColor(usedColors);

    const newPlayer = {
      id: socket.id,
      name: nameFromDB,
      x: Math.floor(Math.random() * 500),
      y: Math.floor(Math.random() * 500),
      color,
    };

    currentRoom.players.set(socket.id, newPlayer);

    socket.emit("init", {
      id: socket.id,
      players: Array.from(currentRoom.players.values()),
    });

    socket.to(roomId).emit("player:join", newPlayer);
  });

  //------------------------------------------------------Player Movement---------------------------------------------------------------------------------------------------------
  socket.on("player:move", ({ roomId, x, y }) => {
    if (!roomId || typeof x !== "number" || typeof y !== "number") return;
    const currentRoom = rooms.get(roomId);
    if (!currentRoom || !currentRoom.players.has(socket.id)) return;

    const playerState = currentRoom.players.get(socket.id);
    playerState.x = x;
    playerState.y = y;
    currentRoom.players.set(socket.id, playerState);

    socket.to(roomId).emit("player:move", { id: socket.id, x, y });
  });

  //-------------------------------------------Global Chatting Code---------------------------------------------------------------------------------------
  socket.on("chat:message", ({ roomId, text, name }) => {
    if (!roomId || !text) return;

    const currentRoom = rooms.has(roomId);
    if (!currentRoom) return;

    const chatMsg = {
      id: socket.id,
      name: name || "Guest",
      text,
    }; console.log("ooo")
   

    io.to(roomId).emit("chat:message", chatMsg);
  });

  //--------------------------------------------Player Leave-----------------------------------------------------------------------------------------------------------
  socket.on("disconnect", () => {
    const roomId = socket.data.roomId;
    if (!roomId) return;

    const roomData = rooms.get(roomId);
    if (roomData && roomData.players.has(socket.id)) {
      roomData.players.delete(socket.id);
      console.log("✅ deleted from room", roomId);
      socket.to(roomId).emit("player:leave", { id: socket.id });
    }

    console.log("User disconnected:", socket.id);
  });
});

const PORT = process.env.PORT || 3000;


 

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: true
}));  


server.listen(PORT, () => {
  console.log(`🚀 Server + Socket.IO running on port ${PORT}`);
});


//277865537635-mgc5kji4stqhksgqt8578rovqblhsdgs.apps.googleusercontent.com