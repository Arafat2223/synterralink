
'use client'
import { useState } from "react"
import { slugify } from "@/lib/utils"

type FormData = {
  title: string
  summary: string
  description: string
  tags: string
  rolesNeeded: string
  country?: string
  coverUrl?: string
}

export default function IdeaForm() {
  const [form, setForm] = useState<FormData>({
    title: "",
    summary: "",
    description: "",
    tags: "",
    rolesNeeded: "",
    country: "",
    coverUrl: ""
  })
  const [submitting, setSubmitting] = useState(false)
  const [ok, setOk] = useState(false)

  function update<K extends keyof FormData>(k: K, v: FormData[K]) {
    setForm(f => ({ ...f, [k]: v }))
  }

  async function submit() {
    setSubmitting(true); setOk(false)
    const payload = {
      title: form.title,
      slug: slugify(form.title),
      summary: form.summary,
      description: form.description,
      tags: form.tags.split(',').map(s=>s.trim()).filter(Boolean),
      rolesNeeded: form.rolesNeeded.split(',').map(s=>s.trim()).filter(Boolean),
      country: form.country || undefined,
      coverUrl: form.coverUrl || undefined,
    }
    const res = await fetch('/api/ideas', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
    setSubmitting(false)
    if (res.ok) {
      setOk(true)
      setForm({ title:"", summary:"", description:"", tags:"", rolesNeeded:"", country:"", coverUrl:"" })
    }
  }

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="card p-4 space-y-3">
        <input className="input" placeholder="Название идеи" value={form.title} onChange={e=>update('title', e.target.value)} />
        <textarea className="textarea h-24" placeholder="Краткое описание (1–2 предложения)" value={form.summary} onChange={e=>update('summary', e.target.value)} />
        <textarea className="textarea h-40" placeholder="Подробное описание (Markdown приветствуется)" value={form.description} onChange={e=>update('description', e.target.value)} />
        <input className="input" placeholder="Теги (через запятую, напр. ecology,ai)" value={form.tags} onChange={e=>update('tags', e.target.value)} />
        <input className="input" placeholder="Нужные роли (через запятую)" value={form.rolesNeeded} onChange={e=>update('rolesNeeded', e.target.value)} />
        <div className="grid grid-cols-2 gap-3">
          <input className="input" placeholder="Страна" value={form.country} onChange={e=>update('country', e.target.value)} />
          <input className="input" placeholder="Обложка (URL, опц.)" value={form.coverUrl} onChange={e=>update('coverUrl', e.target.value)} />
        </div>
        <div className="flex gap-2">
          <button className="btn" onClick={submit} disabled={submitting}>Опубликовать</button>
          <button className="btn-outline" onClick={()=>setForm({ title:"", summary:"", description:"", tags:"", rolesNeeded:"", country:"", coverUrl:"" })}>Сброс</button>
        </div>
        {ok && <p className="text-green-400">Идея опубликована! Обновите список на странице проектов.</p>}
      </div>
      <div className="card p-4">
        <h3 className="text-lg font-semibold mb-2">Превью</h3>
        <div className="space-y-2">
          <div className="text-2xl font-bold">{form.title || "Название идеи"}</div>
          <div className="text-slate-300">{form.summary || "Краткое описание (1–2 предложения)..."}</div>
          <div className="text-sm text-slate-400">Теги: {form.tags || "ecology, ai"}</div>
          <div className="text-sm text-slate-400">Роли: {form.rolesNeeded || "Frontend, PR"}</div>
        </div>
      </div>
    </div>
  )
}
