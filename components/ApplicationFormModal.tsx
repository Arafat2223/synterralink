
'use client'
import { useState } from "react"

export default function ApplicationFormModal({ ideaId, roles }: { ideaId: string, roles: string[] }) {
  const [open, setOpen] = useState(false)
  const [role, setRole] = useState(roles[0] || "")
  const [message, setMessage] = useState("")
  const [status, setStatus] = useState<null | 'ok' | 'err'>(null)

  async function submit() {
    setStatus(null)
    const res = await fetch('/api/applications', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ideaId, role, message })
    })
    if (res.ok) setStatus('ok')
    else setStatus('err')
  }

  return (
    <>
      <button className="btn" onClick={() => setOpen(true)}>Подать заявку</button>
      {open && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
          <div className="card w-full max-w-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Заявка в команду</h3>
              <button className="badge" onClick={()=>setOpen(false)}>закрыть</button>
            </div>
            <label className="block text-sm mb-1">Роль</label>
            <select value={role} onChange={e=>setRole(e.target.value)} className="select mb-3">
              {roles.map(r => <option key={r} value={r}>{r}</option>)}
            </select>

            <label className="block text-sm mb-1">Сообщение (мин. 10 символов)</label>
            <textarea className="textarea h-28" value={message} onChange={e=>setMessage(e.target.value)} />

            <div className="mt-4 flex gap-2">
              <button className="btn" onClick={submit} disabled={message.length<10}>Отправить</button>
              <button className="btn-outline" onClick={()=>setOpen(false)}>Отменить</button>
            </div>
            {status === 'ok' && <p className="text-green-400 mt-3">Заявка отправлена!</p>}
            {status === 'err' && <p className="text-red-400 mt-3">Ошибка при отправке.</p>}
          </div>
        </div>
      )}
    </>
  )
}
