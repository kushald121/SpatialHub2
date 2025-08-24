import React, { useRef, useEffect } from "react";
import Circle from "../../cdn/circle";
import ImgObj from "../../cdn/imgObj";
import { io } from "socket.io-client";
import { obj } from "../../cdn/map3";
import Globalchatbox from "../componentbydewarat/globalchatbox";
import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import { distance } from "../../cdn/util";
import { checkColl } from "../../cdn/util";
import { useNavigate } from "react-router-dom";

//-------------------------------------------------Socket Connection------------------------------------------------------------------------------------------
const socket = io("http://localhost:3000", {
  autoConnect: true,
});

const Main = () => {
  const canvasRef = useRef(null);
  const otherPlayers = useRef(new Map());
  const myIdRef = useRef(null);
  const roomId = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    canvas.height = window.innerHeight;
    canvas.width = window.innerWidth;

    const camera = {
      x: 0,
      y: 0,
      range: {
        xFrom: -50000,
        xTo: 50000,
        yFrom: -50000,
        yTo: 50000,
      },
    };
    const speed = 5;

    const params = new URLSearchParams(window.location.search);
    roomId.current = params.get("room");
    const iddd = params.get("iddd");

    const player = new Circle(canvas.width / 2, canvas.height / 2, 20, "red");
    const img = new ImgObj(50, 50, "/map.jpg", 4000, 4000, Math.PI);
    const img2 = new ImgObj(1000, 50, "/office.jpg", 700, 1000, Math.PI);

    const keys = {
      w: false,
      a: false,
      s: false,
      d: false,
      ArrowUp: false,
      ArrowDown: false,
      ArrowLeft: false,
      ArrowRight: false,
    };

    const handleKeyDown = (e) => {
      if (keys.hasOwnProperty(e.key)) {
        keys[e.key] = true;
      } else if (keys.hasOwnProperty(e.key.toLowerCase())) {
        keys[e.key.toLowerCase()] = true;
      }
    };

    const handleKeyUp = (e) => {
      if (keys.hasOwnProperty(e.key)) {
        keys[e.key] = false;
      } else if (keys.hasOwnProperty(e.key.toLowerCase())) {
        keys[e.key.toLowerCase()] = false;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    let lastSent = { x: player.initialPo.X, y: player.initialPo.Y };

    socket.on("connect", () => {
      myIdRef.current = socket.id;
      if (roomId.current)
        socket.emit("room:join", { roomId: roomId.current, iddd });
    });

    socket.on("init", ({ id, players }) => {
      otherPlayers.current.clear();
      players.forEach((p) => {
        if (id === p.id) {
          player.color = p.color;
          player.initialPo.X = p.x;
          player.initialPo.Y = p.y;
        } else {
          otherPlayers.current.set(
            p.id,
            new Circle(p.x, p.y, 20, p.color || "gray")
          );
        }
      });
    });

    socket.on("player:join", ({ id, x, y, color }) => {
      if (id !== myIdRef.current && !otherPlayers.current.has(id)) {
        otherPlayers.current.set(id, new Circle(x, y, 20, color || "gray"));
      }
      toast("User Join " + id);
    });

    socket.on("player:move", ({ id, x, y }) => {
      if (id === myIdRef.current) return;
      const circle = otherPlayers.current.get(id);
      if (circle) {
        circle.initialPo.X = x;
        circle.initialPo.Y = y;
      }
    });

    socket.on("player:leave", ({ id }) => {
      otherPlayers.current.delete(id);
      toast("User leave " + id);
    });

    function animation() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      player.vel.x = 0;
      player.vel.y = 0;

      if (keys.w || keys.ArrowUp) {
        player.vel.y = -speed;
      } else if (keys.s || keys.ArrowDown) {
        player.vel.y = speed;
      }

      if (keys.a || keys.ArrowLeft) {
        player.vel.x = -speed;
      } else if (keys.d || keys.ArrowRight) {
        player.vel.x = speed;
      }

      if (player.vel.x !== 0 && player.vel.y !== 0) {
        const factor = Math.sqrt(0.5);
        player.vel.x *= factor;
        player.vel.y *= factor;
      }

      player.initialPo.X += player.vel.x;
      player.initialPo.Y += player.vel.y;

      // --- Update camera ---
      camera.x = player.initialPo.X - canvas.width / 2;
      camera.y = player.initialPo.Y - canvas.height / 2;

      // --- Draw objects and check collisions ---
      obj.forEach((o) => {
        o.draw(ctx, camera, false);

        

        checkColl(player.point(), o.point(), (v3) => {
          player.initialPo.X += v3.x * speed;
          player.initialPo.Y += v3.y * speed;
          player.collide = true;
          switch (o.name) {
          case "Halls":
             navigate("/Hall");
             break;
          case "Mazes":
             navigate("/Mazes");
             break;
          case "Offices":
             navigate("/Offices");
             break;
          case "Ss":
             navigate("/SnakeAndLadder");
             break;
          default:
        }
        });
      });

      // --- Other players ---
      for (const op of otherPlayers.current.values()) {
        op.draw(ctx, camera, false);
        if (distance(player.x, player.y, op.x, op.y) < 100) {
          console.log("koi aa ya hai");
        }
      }

      //  img.draw(ctx,camera,false)

      // --- Player update & draw ---
      player.update();
      player.draw(ctx, camera, false);

      // --- Networking ---
      if (
        player.initialPo.X !== lastSent.x ||
        player.initialPo.Y !== lastSent.y
      ) {
        lastSent = { x: player.initialPo.X, y: player.initialPo.Y };
        if (roomId) {
          socket.emit("player:move", { roomId: roomId.current, ...lastSent });
        }
      }

      requestAnimationFrame(animation);
    }

    animation();

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      socket.off();
    };
  }, []);

  //-----------------------------------------------Chating Part---------------------------------------------------------------------------------------------------------
  const [Globalmessages, setGlobalmessages] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  function sendMessage(name, message) {
    socket.emit("chat:message", {
      roomId: roomId.current,
      name,
      text: message,
    });
  }

  useEffect(() => {
    socket.on("chat:message", (msg) => {
      setGlobalmessages((prev) => [...prev, msg]);
      if (!isOpen) {
        toast(msg.text);
      }
    });

    return () => {
      socket.off("chat:message");
    };
  }, [isOpen]);

  return (
    <div>
      <ToastContainer />
      <canvas ref={canvasRef} className="bg-[#3AAE65] h-[100vh] w-[100vw]" />
      <Globalchatbox
        messages={Globalmessages}
        sendMessage={sendMessage}
        isOpen={isOpen}
        setIsOpen={setIsOpen}
      />
    </div>
  );
};

export default Main;
