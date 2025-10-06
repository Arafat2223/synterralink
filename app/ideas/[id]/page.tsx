
import ApplicationFormModal from "@/components/ApplicationFormModal"

async function getIdea(id: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ''}/api/ideas/${id}`, { cache: 'no-store' })
  if (!res.ok) return null
  return res.json()
}

export default async function IdeaDetailPage({ params }: { params: { id: string } }) {
  const idea = await getIdea(params.id)
  if (!idea) return <div className="card p-6">Проект не найден</div>
  return (
    <div className="grid md:grid-cols-3 gap-6">
      <div className="md:col-span-2 space-y-4">
        <div className="card p-6">
          <h1>{idea.title}</h1>
          <p className="text-slate-400 mt-1">{idea.summary}</p>
          <div className="flex gap-2 mt-3 flex-wrap">
            {idea.tags.map((t: string) => <span key={t} className="badge">#{t}</span>)}
          </div>
        </div>
        <div className="card p-6 space-y-3">
          <h3 className="text-lg font-semibold">Описание</h3>
          <p className="whitespace-pre-wrap text-slate-200">{idea.description}</p>
        </div>
        <div className="card p-6 space-y-3">
          <h3 className="text-lg font-semibold">Комментарии</h3>
          <p className="text-slate-400">Скоро…</p>
        </div>
      </div>
      <aside className="space-y-4">
        <div className="card p-6 space-y-2">
          <div className="text-sm text-slate-400">Статус</div>
          <div className="badge">{idea.status}</div>
          <div className="text-sm text-slate-400 mt-3">Нужные роли</div>
          <div className="flex gap-2 flex-wrap">
            {idea.rolesNeeded.map((r: string) => <span key={r} className="badge">{r}</span>)}
          </div>
        </div>
        <div className="card p-6">
          <ApplicationFormModal ideaId={idea.id} roles={idea.rolesNeeded} />
        </div>
        <div className="card p-6">
          <div className="text-sm text-slate-400">Автор</div>
          <div className="font-semibold">{idea.author.name}</div>
          <div className="text-slate-400 text-sm">@{idea.author.handle}</div>
        </div>
      </aside>
    </div>
  )
}
