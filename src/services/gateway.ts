const base = (import.meta.env.VITE_LEGALEASE_API_URL || '').trim().replace(/\/+$/, '')
export const enabled = /^https:\/\/[^/]+/.test(base) || base === '/api'
export const valid = (token:unknown): token is string =>
    typeof token === 'string' && token.trim().length > 0 && !/^(mock|demo|undefined|null)/i.test(token.trim())

async function request(endpoint:string, body:Record<string,string>, signIn=false){
    if(!enabled) throw Error('Service unavailable')
    const token=localStorage.getItem('token')
    if(!signIn && !valid(token)) throw Error('Sign in again')
    const response=await fetch(base+endpoint,{
        method:'POST', headers:{'Content-Type':'application/json',...(!signIn?{Authorization:'Bearer '+token}:{})},
        redirect:'error',cache:'no-store',signal:AbortSignal.timeout(25000),body:JSON.stringify(body)
    })
    if(!signIn && response.status===401){
        localStorage.removeItem('token')
        window.location.replace('/login')
    }
    if(!response.ok) throw Error('Service unavailable')
    const data=await response.json()
    if(signIn && !valid(data?.token)) throw Error('Invalid session')
    if(!signIn && ![data?.reply,data?.simplified,data?.text].some(value=>typeof value==='string'&&value.trim())) throw Error('Empty answer')
    return data
}
export const api={
    auth:{
        login:(email:string,password:string)=>request('/auth/login',{email,password},true),
        register:(name:string,email:string,password:string)=>request('/auth/register',{name,email,password},true)
    },
    ai:{
        chat:(message:string)=>request('/ai/chat',{message}),
        simplify:(text:string)=>request('/ai/simplify',{text})
    }
}
