
export default function Page(){
  return (
    <div className='space-y-4'>
      <h1>Наша команда</h1>
      <div className='grid md:grid-cols-3 gap-4'>
        <div className='card p-6'><div className='font-semibold'>Буларов Алим</div><div className='text-slate-400'>Founder & Vision Lead</div></div>
        <div className='card p-6'><div className='font-semibold'>Буларов Камаль</div><div className='text-slate-400'>CEO & Communications Lead</div></div>
        <div className='card p-6'><div className='font-semibold'>Арафат</div><div className='text-slate-400'>Tech & AI Developer</div></div>
      </div>
    </div>
  )
}
