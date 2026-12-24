import React from 'react'
import { ExternalLink } from 'lucide-react'
import type { Publication } from '../../data/portfolio'

/** Research papers. `compact` hides the highlights (used on the Resume page). */
export const PublicationList: React.FC<{ items: Publication[]; compact?: boolean }> = ({ items, compact = false }) => (
  <ul className="flex flex-col gap-4">
    {items.map(p => (
      <li key={p.url} className="text-xs">
        <a
          href={p.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-start gap-1.5 font-semibold hover:underline"
          style={{ color: 'var(--text-strong)' }}
        >
          {p.title}
          <ExternalLink size={11} className="shrink-0 mt-0.5" />
        </a>
        <div className="mt-0.5" style={{ color: 'var(--blue)' }}>{p.venue} · {p.date}</div>
        {!compact && (
          <ul className="list-disc pl-4 mt-2 space-y-1.5 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            {p.highlights.map(h => <li key={h}>{h}</li>)}
          </ul>
        )}
      </li>
    ))}
  </ul>
)
