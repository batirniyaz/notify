import { createServer } from "http";
import { Server } from "socket.io";

const httpServer = createServer();
const io = new Server(httpServer, {
    cors: {
        origin: "http://localhost:3000",
    },
});

const usersSocket = {}

io.on("connection", (socket) => {
  socket.on("register", (userID) => {
      usersSocket[userID] = socket.id;
      console.log(usersSocket)
  })
  socket.on("newNotify", (message) => { // {type: string, rec_id: number, senderId: string}
      const senderUserId = message.senderId
      const receiverId = String(message.rec_id)
      console.log(message)
      const receiverSocketID = usersSocket[receiverId];
      io.to(receiverSocketID).emit("newNotify", `Your post was ${message.type}d by ${senderUserId}`);
  })
  socket.on("disconnect", () => {
      delete usersSocket[socket.id];
  })


});

httpServer.listen(4001, () => {
  console.log("server running on 4001");
});