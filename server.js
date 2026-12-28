const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);
const PORT = process.env.PORT || 3000;
app.use(express.static("public"));

const seats = [
  { id:"colab-1", x:245, y:245, role:"Colaborador" },
  { id:"colab-2", x:370, y:245, role:"Colaborador" },
  { id:"colab-3", x:495, y:245, role:"Colaborador" },
  { id:"colab-4", x:245, y:365, role:"Colaborador" },
  { id:"colab-5", x:370, y:365, role:"Colaborador" },
  { id:"colab-6", x:495, y:365, role:"Colaborador" },
  { id:"supervisor", x:660, y:305, role:"Supervisor" }
];
const players = new Map();
const colors = ["#f29c62","#75b8d8","#c38ad9","#8fc98a","#e2c56e","#df8b9b","#8e9fdf"];

io.on("connection", socket => {
  socket.emit("welcome", { seats, players:[...players.values()] });
  socket.on("join", ({name, seatId, color}) => {
    const clean = String(name || "Invitado").trim().slice(0,18) || "Invitado";
    const seat = seats.find(s => s.id === seatId);
    if (!seat) return socket.emit("notice","Seleccione una estación válida.");
    const occupied = [...players.values()].some(p => p.seatId === seatId && p.id !== socket.id);
    if (occupied) return socket.emit("notice","Esa estación ya está ocupada.");
    if (players.size >= 7 && !players.has(socket.id)) return socket.emit("notice","La oficina está llena (7 jugadores).");
    const player = { id:socket.id, name:clean, seatId, x:seat.x, y:seat.y, color:colors[Math.abs(Number(color)||0)%colors.length], emote:"" };
    players.set(socket.id, player);
    io.emit("state", [...players.values()]);
    io.emit("system", `${clean} se unió a la oficina.`);
  });
  socket.on("move", ({x,y}) => {
    const p=players.get(socket.id); if(!p) return;
    p.x=Math.max(90,Math.min(790,Number(x)||p.x));
    p.y=Math.max(130,Math.min(475,Number(y)||p.y));
    io.emit("state",[...players.values()]);
  });
  socket.on("emote", emote => {
    const p=players.get(socket.id); if(!p) return;
    p.emote=String(emote).slice(0,8); io.emit("state",[...players.values()]);
    setTimeout(()=>{const current=players.get(socket.id);if(current){current.emote="";io.emit("state",[...players.values()]);}},2200);
  });
  socket.on("chat", message => {
    const p=players.get(socket.id); if(!p) return;
    const body=String(message||"").trim().slice(0,180); if(!body) return;
    io.emit("chat",{name:p.name,message:body,at:new Date().toLocaleTimeString("es-GT",{hour:"2-digit",minute:"2-digit"})});
  });
  socket.on("disconnect",()=>{
    const p=players.get(socket.id); if(p){players.delete(socket.id);io.emit("state",[...players.values()]);io.emit("system",`${p.name} salió de la oficina.`);}
  });
});
server.listen(PORT,()=>console.log(`Oficina virtual en puerto ${PORT}`));
