"use client";
import { useState } from "react";

export default function Page() {
  const [naam, setNaam] = useState("");
  const [kaam, setKaam] = useState("");
  const [text, setText] = useState("");

  async function handleGet() {
    const res = await fetch("/api/todos");
    const data = await res.json();
    setText(data.jawab);
  }

  async function handlePost() {
    const res = await fetch("/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ naam, kaam }),
    });
    const data = await res.json();
    setText(data.jawab);
  }

  async function handlePut() {
    const res = await fetch("/api/todos", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ naam, kaam }),
    });
    const data = await res.json();
    setText(data.jawab);
  }

  async function handlePatch() {
    const res = await fetch("/api/todos", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kaam }),
    });
    const data = await res.json();
    setText(data.jawab);
  }

async function handleDelete() {
    const res = await fetch("/api/todos", {
      method: "DELETE",
    });
    const data = await res.json();
    setText(data.jawab);
  }
  
  return (
    <div style={{ padding: 24 }}>
      <input
        value={naam}
        onChange={(e) => setNaam(e.target.value)}
        placeholder="Naam likho"
        style={{ marginRight: 8 }}
      />
      <input
        value={kaam}
        onChange={(e) => setKaam(e.target.value)}
        placeholder="Kaam likho"
        style={{ marginRight: 8 }}
      />
      <button onClick={handlePost} style={{ marginRight: 6 }}>
        POST
      </button>
      <button onClick={handlePut} style={{ marginRight: 6 }}>
        PUT
      </button>
      <button onClick={handlePatch} style={{ marginRight: 6 }}>
        PATCH
      </button>
      <button onClick={handleGet}>GET</button>
      <button onClick={handleDelete} style={{ marginRight: 6 }}>
        DELETE
      </button>
      <p>{text}</p>
    </div>
  );
}
















