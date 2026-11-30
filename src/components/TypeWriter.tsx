"use client";
import { useEffect, useState } from "react";

export default function TypeWriter({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[i];
    const full = !deleting && text === word;
    const t = setTimeout(
      () => {
        if (full) return setDeleting(true);
        if (deleting && text === "") {
          setDeleting(false);
          return setI((i + 1) % words.length);
        }
        setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
      },
      full ? 1300 : deleting ? 40 : 80
    );
    return () => clearTimeout(t);
  }, [text, deleting, i, words]);

  return (
    <span className="text-gradient font-mono-tech">
      {text}
      <span className="cursor-blink text-accent">|</span>
    </span>
  );
}