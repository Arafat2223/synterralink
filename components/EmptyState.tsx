
export default function EmptyState({ title, cta }: { title: string, cta?: React.ReactNode }) {
  return (
    <div className="card p-10 text-center">
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-slate-400">Попробуйте изменить фильтры или создать новую идею.</p>
      {cta && <div className="mt-4">{cta}</div>}
    </div>
  )
}
