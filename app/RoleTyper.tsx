"use client";
import { useEffect, useState } from "react";

// Types each role, pauses, deletes it, moves to the next.
export default function RoleTyper({ roles }: { roles: string[] }) {
  const [i, setI] = useState(0);
  const [text, setText] = useState(roles[0]);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = roles[i % roles.length];
    let wait = deleting ? 35 : 70;
    if (!deleting && text === full) wait = 1800;
    if (deleting && text === "") wait = 250;

    const t = setTimeout(() => {
      if (!deleting && text === full) setDeleting(true);
      else if (deleting && text === "") { setDeleting(false); setI((n) => n + 1); }
      else setText(deleting ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1));
    }, wait);
    return () => clearTimeout(t);
  }, [text, deleting, i, roles]);

  return (
    <span className="text-gradient">
      {text}
      <span className="cursor ml-1 inline-block h-[0.9em] w-[3px] translate-y-1 bg-amber-400" />
    </span>
  );
}
