"use client";
import { useEffect, useState } from "react";

export default function WritingDesk() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [message, setMessage] = useState("");

  // get my draft back if I refresh
  useEffect(() => {
    try {
      setTitle(localStorage.getItem("title") || "");
      setBody(localStorage.getItem("body") || "");
    } catch {}
  }, []);

  function save(name, value) {
    try {
      localStorage.setItem(name, value);
    } catch {}
  }

  async function copyLetter() {
    try {
      await navigator.clipboard.writeText(JSON.stringify({ title, body }) + ",");
      setMessage("copied! now paste it in letters.js");
    } catch {
      setMessage("couldn't copy, type it in letters.js instead");
    }
  }

  return (
    <div>

    </div>
  );
}
