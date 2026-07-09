import React from 'react';
import { Music2 } from 'lucide-react';

export function SongButton({ title, url }: { title: string, url: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 text-sm italic text-muted-foreground hover:text-accent transition-colors duration-300 font-serif border border-border/40 rounded-full px-4 py-2 my-1 mr-3 hover:border-accent/40 bg-background/30"
    >
      <Music2 size={14} />
      <span>suno: {title}</span>
    </a>
  );
}
