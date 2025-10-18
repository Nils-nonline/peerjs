const express = require("express");
const { ExpressPeerServer } = require("peer");

const app = express();
const server = require("http").createServer(app);

const peerServer = ExpressPeerServer(server, {
  debug: true,
  path: "/myapp",
  allow_discovery: true,
});

app.use("/peerjs", peerServer);

const port = process.env.PORT || 3000;
server.listen(port, () => {
  console.log(`PeerServer running on port ${port}`);
});