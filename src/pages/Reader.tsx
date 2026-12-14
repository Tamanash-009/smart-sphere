import {useState} from 'react'

const words = new Map([
  ['prior to','before'],['in the event that','if'],['subsequent to','after'],
  ['for the purpose of','to'],['commence','start'],['terminate','end'],
  ['pursuant to','under'],['with respect to','about'],['in accordance with','following']
])

export default function Reader(){
  const [input, set]=useState("Prior to signing, read the terms with respect to delivery.")
  const matches=[...words].filter(([phrase])=>new RegExp('\\b'+phrase+'\\b','i').test(input))
  return <div className="mt-6 space-y-3">
    <label className="font-semibold" htmlFor="example">Find formal phrases</label>
    <textarea id="example" value={input} maxLength={5000} rows={4} onChange={e=>set(e.target.value)} className="w-full rounded-xl border border-slate-400 bg-white p-4"/>
    <div aria-live="polite">{matches.length?matches.map(([phrase,meaning])=>
      <article className="flex justify-between gap-2 border-t border-slate-300 py-3" key={phrase}><span>{phrase}</span><strong>{meaning}</strong></article>):'No matches in the small offline glossary.'}</div>
    <button className="underline" onClick={()=>set('')}>Clear text</button>
    <p className="text-xs leading-5">Local glossary only. Check each suggestion in context. Text stays in this tab.</p>
  </div>
}
