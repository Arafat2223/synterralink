
export default function Page() {
  return (
    <div className="space-y-10">
      <section className="card overflow-hidden relative">
        <div className="p-10 md:p-14">
          <h1>Соединяем интеллект и планету</h1>
          <p className="text-slate-300 mt-2 max-w-2xl">SynterraLink — глобальный хаб, где идеи превращаются в проекты. Запусти свою идею или присоединись к команде.</p>
          <div className="mt-5 flex gap-3">
            <a href="/ideas/new" className="btn">Создать идею</a>
            <a href="/ideas" className="btn-outline">Смотреть проекты</a>
          </div>
        </div>
        <div className="absolute inset-0 pointer-events-none" style={{background: 'radial-gradient(600px 300px at 80% 30%, rgba(53,224,255,.12), transparent), radial-gradient(400px 200px at 70% 80%, rgba(46,230,166,.12), transparent)'}} />
      </section>

      <section>
        <h2>Projects for Planet</h2>
        <p className="text-slate-400">Подборка идей из каталога</p>
        {/* На главной можно позже подтянуть последние 6 идей через fetch */}
        <div className="grid md:grid-cols-3 gap-4 mt-4">
          <div className="card p-6">Пример карточки проекта</div>
          <div className="card p-6">Пример карточки проекта</div>
          <div className="card p-6">Пример карточки проекта</div>
        </div>
      </section>

      <section>
        <h2>AI Zone</h2>
        <div className="grid md:grid-cols-3 gap-4 mt-4">
          <div className="card p-6">AI Chat (скоро)</div>
          <div className="card p-6">AI Art (скоро)</div>
          <div className="card p-6">AI Data (скоро)</div>
        </div>
      </section>
    </div>
  )
}
