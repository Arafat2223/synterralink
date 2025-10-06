
import Link from "next/link"
import type { Idea } from "@/lib/types"

export default function IdeaCard({ idea }: { idea: Idea }) {
  return (
    <div className="card p-4 flex flex-col gap-3 hover:shadow-[0_0_60px_rgba(53,224,255,.12)] transition-shadow">
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-lg font-semibold">{idea.title}</h3>
        <span className="badge">{idea.status}</span>
      </div>
      <p className="text-slate-300 line-clamp-2">{idea.summary}</p>
      <div className="flex flex-wrap gap-2">
        {idea.tags.map(t => <span key={t} className="badge">#{t}</span>)}
      </div>
      <div className="mt-auto flex items-center justify-between">
        <div className="text-sm text-slate-400">Автор: {idea.author.name}</div>
        <Link href={`/ideas/${idea.id}`} className="btn-outline">Подробнее</Link>
      </div>
    </div>
  )
}
