
import IdeaCard from "@/components/IdeaCard"

async function getIdeas(searchParams: Record<string, string | string[] | undefined>) {
  const qs = new URLSearchParams()
  for (const [k,v] of Object.entries(searchParams)) if (typeof v === 'string') qs.set(k, v)
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ''}/api/ideas?` + qs.toString(), { cache: 'no-store' })
  return res.json()
}

export default async function IdeasPage({ searchParams }: { searchParams: Record<string, string | string[] | undefined> }) {
  const data = await getIdeas(searchParams)
  const ideas = data.items as any[]
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h1>Идеи</h1>
          <p className="text-slate-400">Просматривай, фильтруй и выбирай проект</p>
        </div>
        <a href="/ideas/new" className="btn">Создать идею</a>
      </div>

      {/* простые инлайн фильтры через query params можно добавить позже на клиенте */}
      <div className="grid md:grid-cols-3 gap-4">
        {ideas.length ? ideas.map((i: any) => <IdeaCard key={i.id} idea={i} />) : (
          <div className="card p-10 text-center">Пока пусто. Будь первым, кто создаст идею!</div>
        )}
      </div>
    </div>
  )
}
