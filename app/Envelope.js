"use client";
import { useState } from "react";
import { mainLetter, sealInitial } from "./letters";

export default function Envelope() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button className="seal" onClick={() => setOpen(!open)}>
        {sealInitial}
      </button>
      <p>{open ? "click again to close" : "click to open"}</p>
      {open && <p className="paper">{mainLetter}</p>}
    </div>
  );
}
