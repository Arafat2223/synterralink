
import IdeaForm from "@/components/IdeaForm"

export default function NewIdeaPage() {
  return (
    <div className="space-y-4">
      <h1>Опубликовать идею</h1>
      <p className="text-slate-400">Заполни форму и сделай первый шаг к реальному проекту.</p>
      <IdeaForm />
    </div>
  )
}
