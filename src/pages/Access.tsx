import Reader from './Reader'
import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, BookOpen } from 'lucide-react'
import { api, enabled } from '../services/gateway'

export default function Access({register=false}:{register?:boolean}){
  const [plain,toggle]=useState(false)
  const [busy,wait]=useState(false)
  const [error,report]=useState('')
  const navigate=useNavigate()
  async function submit(e:FormEvent<HTMLFormElement>){
    e.preventDefault()
    if(!enabled||busy)return
    const form=new FormData(e.currentTarget)
    const email=String(form.get('email')).trim()
    const password=String(form.get('password'))
    wait(true);report('')
    try{
      localStorage.removeItem('token')
      const data=register?await api.auth.register(String(form.get('name')).trim(),email,password):await api.auth.login(email,password)
      localStorage.setItem('token',data.token)
      navigate('/',{replace:true})
    }catch{report('No session started. Check your details and connection, then retry.')}
    finally{wait(false)}
  }
  return <main className="min-h-screen bg-[#091820] text-[#f4f5ef] grid items-center px-6 py-12">
    <div className="mx-auto grid w-full max-w-5xl items-center gap-12 lg:grid-cols-2">
      <section>
        <div className="flex items-center gap-3 text-xl font-semibold"><BookOpen className="text-teal-200"/>LegalEase</div>
        <h1 className="my-8 text-white font-serif text-5xl leading-tight tracking-tight sm:text-7xl">Read the fine print<br/><em className="text-teal-200">in plain words.</em></h1>
        <div className="rounded-3xl border border-white/15 bg-white/5 p-6">
          <p className="text-xs uppercase tracking-widest text-teal-200">Fictional example · {plain?'Plain language':'Original clause'}</p>
          <article key={String(plain)} className="my-5 min-h-24 text-xl leading-relaxed">{plain?'Email us within seven days of receiving the item if anything is wrong.':'The recipient shall notify us by electronic mail of any discrepancy within seven days of receipt of the item.'}</article>
          <button className="flex items-center gap-3 rounded-full bg-teal-200 px-5 py-3 font-semibold text-slate-950" onClick={()=>toggle(!plain)}>{plain?'Show original':'Simplify example'}<ArrowRight size={18}/></button>
        </div>
      </section>
      <section className="rounded-3xl bg-[#f4f3ec] p-7 text-slate-950 sm:p-10">
        <h2 className="mb-5 text-slate-950 text-3xl font-semibold tracking-tight">{enabled?(register?'Create account':'Sign in'):'Explore LegalEase'}</h2>
        {enabled?<form className="space-y-5" onSubmit={submit}>
          {register&&<label className="block">Name<input required name="name" autoComplete="name" className="mt-2 block w-full rounded-xl border border-slate-400 bg-white p-3"/></label>}
          <label className="block">Email<input required name="email" type="email" autoComplete="email" className="mt-2 block w-full rounded-xl border border-slate-400 bg-white p-3"/></label>
          <label className="block">Password<input required name="password" type="password" autoComplete={register?'new-password':'current-password'} className="mt-2 block w-full rounded-xl border border-slate-400 bg-white p-3"/></label>
          {error&&<p role="alert" className="text-red-800">{error}</p>}
          <button disabled={busy} className="w-full rounded-full bg-[#0b3034] px-4 py-4 font-semibold text-white">{busy?'Connecting…':register?'Create account':'Sign in'}</button>
          <Link className="block underline" to={register?'/login':'/register'}>{register?'Back to sign in':'Create account'}</Link>
        </form>:<><p className="leading-7">Compare the two versions of the example to see how the wording changes. This preview runs on your device. Sign-in, chat and private document processing are currently unavailable.</p><Reader/></>}
      </section>
    </div>
  </main>
}
