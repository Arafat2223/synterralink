
'use client'
import { useRouter, useSearchParams } from "next/navigation"
import { useEffect, useState } from "react"

export default function IdeaFilters() {
  const router = useRouter()
  const sp = useSearchParams()
  const [search, setSearch] = useState(sp.get("search") ?? "")
  const [tag, setTag] = useState(sp.get("tag") ?? "")
  const [status, setStatus] = useState(sp.get("status") ?? "")

  useEffect(() => {
    const params = new URLSearchParams()
    if (search) params.set("search", search)
    if (tag) params.set("tag", tag)
    if (status) params.set("status", status)
    const qs = params.toString()
    router.replace(`/ideas${qs ? "?" + qs : ""}`)
  }, [search, tag, status])

  return (
    <div className="card p-4 grid md:grid-cols-3 gap-3">
      <input className="input" placeholder="Поиск..." value={search} onChange={e=>setSearch(e.target.value)} />
      <input className="input" placeholder="Тег (например ecology)" value={tag} onChange={e=>setTag(e.target.value)} />
      <select className="select" value={status} onChange={e=>setStatus(e.target.value)}>
        <option value="">Статус: любой</option>
        <option value="idea">idea</option>
        <option value="recruiting">recruiting</option>
        <option value="in-progress">in-progress</option>
        <option value="completed">completed</option>
      </select>
    </div>
  )
}
