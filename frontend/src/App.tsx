import { useState, FormEvent } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'

interface Machine { id:string; brand:string; model:string; price_eur:number; capacity_kg:number; energy_efficiency_class:string; energy_kwh_per_100_cycles:number; water_liters_per_cycle:number; lifetime_cost_eur:number; annual_running_cost_eur:number }
interface Result { recommendations:Machine[]; breakeven:{higher_price_machine:Machine;lower_price_machine:Machine;years:number|null;within_ownership:boolean}; chart:Record<string,number>[]; assumptions:{cycles_per_year:number;ownership_years:number} }

const euro = (n:number) => new Intl.NumberFormat('en-DE',{style:'currency',currency:'EUR',maximumFractionDigits:0}).format(n)

function App(){
  const [device,setDevice]=useState('washing_machine')
  const [cycles,setCycles]=useState(4)
  const [years,setYears]=useState(8)
  const [electricity,setElectricity]=useState(0.35)
  const [water,setWater]=useState(6.5)
  const [result,setResult]=useState<Result|null>(null)
  const [loading,setLoading]=useState(false)
  const [error,setError]=useState('')

  async function submit(e:FormEvent){
    e.preventDefault(); setLoading(true); setError('')
    try{
      const r=await fetch('/api/recommendations',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({cycles_per_week:cycles,ownership_years:years,electricity_eur_kwh:electricity,water_eur_m3:water})})
      if(!r.ok) throw new Error('Could not calculate recommendations')
      setResult(await r.json()); document.getElementById('results')?.scrollIntoView({behavior:'smooth'})
    }catch(err){setError(err instanceof Error?err.message:'Something went wrong')}
    finally{setLoading(false)}
  }

  const chartKeys=result?.recommendations.map(m=>`${m.brand} ${m.model}`.replace(/ /g,'_'))||[]
  const colors=['#12372A','#79A03F','#A6BFA1']

  return <div className="min-h-screen">
    <nav className="absolute top-0 z-20 flex w-full items-center justify-between px-6 py-5 text-white lg:px-12">
      <button onClick={()=>scrollTo({top:0,behavior:'smooth'})} className="flex items-center gap-2 text-xl font-bold"><span className="grid h-9 w-9 place-items-center rounded-full bg-lime text-forest">e</span>ecovalue</button>
      <a href="#calculator" className="rounded-full border border-white/40 px-5 py-2.5 text-sm font-semibold backdrop-blur hover:bg-white hover:text-forest">Find your value</a>
    </nav>

    <header className="relative min-h-[680px] overflow-hidden bg-forest px-6 pb-20 pt-36 text-white lg:px-12">
      <div className="absolute -right-24 top-16 h-[520px] w-[520px] rounded-full border-[90px] border-white/[0.04]"/><div className="absolute bottom-[-180px] left-[45%] h-[420px] w-[420px] rounded-full bg-lime/[0.06]"/>
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.15fr_.85fr]">
        <div>
          <p className="mb-6 text-sm font-bold uppercase tracking-[0.28em] text-lime">Buy for how you live</p>
          <h1 className="max-w-3xl font-serif text-6xl leading-[0.98] md:text-7xl">The cheapest option isn't always the best value.</h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-white/72">Ecovalue compares purchase price with real energy and water use, so you can choose the appliance that saves the most over time.</p>
          <a href="#calculator" className="mt-9 inline-flex rounded-full bg-lime px-7 py-4 font-bold text-forest transition hover:-translate-y-1">Calculate my savings <span className="ml-3">→</span></a>
        </div>
        <div className="relative hidden lg:block">
          <div className="ml-auto w-[390px] rounded-[2rem] bg-[#EEF3E8] p-5 text-forest shadow-2xl">
            <div className="rounded-[1.5rem] bg-white p-7"><div className="mb-8 flex justify-between"><span className="text-xs font-bold uppercase tracking-widest text-forest/50">Lifetime value</span><span className="rounded-full bg-sage px-3 py-1 text-xs font-bold">Top match</span></div><div className="font-serif text-5xl">€{result ? Math.round(result.recommendations[0].lifetime_cost_eur) : '612'}</div><p className="mt-2 text-sm text-forest/60">estimated 8-year cost</p><div className="mt-8 h-2 rounded-full bg-forest/10"><div className="h-2 w-[72%] rounded-full bg-lime"/></div></div>
            <div className="mt-5 grid grid-cols-2 gap-4"><div className="rounded-2xl bg-sage p-5"><p className="text-xs text-forest/60">Purchase</p><p className="mt-1 text-2xl font-bold">€{result ? Math.round(result.recommendations[0].price_eur) : '289'}</p></div><div className="rounded-2xl bg-white p-5"><p className="text-xs text-forest/60">Running / year</p><p className="mt-1 text-2xl font-bold">€{result ? Math.round(result.recommendations[0].annual_running_cost_eur) : '40'}</p></div></div>
          </div>
        </div>
      </div>
    </header>

    <main>
      <section className="border-b border-forest/10 bg-white px-6 py-8"><div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-x-16 gap-y-3 text-sm font-semibold text-forest/60"><span>✓ Purchase cost included</span><span>✓ Electricity & water included</span><span>✓ Based on your usage</span><span>✓ Transparent comparison</span></div></section>

      <section id="calculator" className="px-6 py-20 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-2xl"><p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#6C8C47]">Your household</p><h2 className="font-serif text-5xl">Find the right washing machine</h2></div>
          <div className="grid overflow-hidden rounded-[2rem] bg-white shadow-[0_16px_60px_rgba(18,55,42,.08)] lg:grid-cols-[280px_1fr]">
            <aside className="bg-sage p-8"><label className="text-xs font-bold uppercase tracking-widest text-forest/50">Appliance</label><select value={device} onChange={e=>setDevice(e.target.value)} className="mt-3 w-full rounded-xl border border-forest/10 bg-white px-4 py-3 font-semibold outline-none"><option value="washing_machine">Washing machine</option><option value="dryer" disabled>Dryer — coming soon</option><option value="dishwasher" disabled>Dishwasher — coming soon</option><option value="fridge" disabled>Fridge — coming soon</option></select><div className="mt-8 rounded-xl border border-forest/10 bg-white/50 p-4 text-sm leading-6 text-forest/65"><strong className="block text-forest">Currently supported</strong>Washing machines only. Your result uses 100-cycle energy and water data.</div></aside>
            <form onSubmit={submit} className="grid gap-6 p-8 md:grid-cols-2 lg:p-10">
              <NumberField label="Washing cycles per week" value={cycles} setValue={setCycles} suffix="cycles" min={1} max={50} />
              <NumberField label="Minimum ownership duration" value={years} setValue={setYears} suffix="years" min={1} max={30} />
              <NumberField label="Electricity price" value={electricity} setValue={setElectricity} suffix="€/kWh" min={0.01} max={5} step={0.01} />
              <NumberField label="Water + wastewater price" value={water} setValue={setWater} suffix="€/m³" min={0.01} max={20} step={0.01} />
              {error && <p className="text-red-700 md:col-span-2">{error}</p>}
              <button disabled={loading} className="mt-2 rounded-full bg-forest px-7 py-4 font-bold text-white hover:bg-[#1b4a38] disabled:opacity-60 md:col-span-2">{loading?'Calculating…':'Compare lifetime value →'}</button>
            </form>
          </div>
        </div>
      </section>

      {result && <section id="results" className="bg-forest px-6 py-20 text-white lg:px-12"><div className="mx-auto max-w-7xl"><div className="mb-10 flex flex-wrap items-end justify-between gap-4"><div><p className="mb-2 text-sm font-bold uppercase tracking-[.2em] text-lime">Your matches</p><h2 className="font-serif text-5xl">Top 3 for your household</h2></div><p className="text-sm text-white/60">{result.assumptions.cycles_per_year} cycles / year · {years}-year horizon</p></div>
        <div className="grid gap-5 lg:grid-cols-3">{result.recommendations.map((m,i)=><article key={m.id} className={`rounded-[1.5rem] p-6 ${i===0?'bg-lime text-forest':'bg-white text-forest'}`}><div className="mb-8 flex items-start justify-between"><div><span className="text-xs font-bold uppercase tracking-widest opacity-60">#{i+1} match</span><h3 className="mt-2 font-serif text-2xl">{m.brand} {m.model}</h3></div><span className="rounded-full border border-current px-3 py-1 text-sm font-bold">{m.energy_efficiency_class}</span></div><p className="text-sm opacity-60">Estimated lifetime cost</p><p className="mt-1 font-serif text-4xl">{euro(m.lifetime_cost_eur)}</p><div className="mt-6 grid grid-cols-2 border-t border-forest/10 pt-5 text-sm"><div><span className="block opacity-60">Purchase</span><strong>{euro(m.price_eur)}</strong></div><div><span className="block opacity-60">Running / year</span><strong>{euro(m.annual_running_cost_eur)}</strong></div></div><p className="mt-5 text-sm leading-6">{i===0?'Lowest total cost for your use case, combining purchase and operating costs.':i===1?'A strong alternative with competitive purchase and running costs.':'Worth considering based on the price and consumption profile.'} Capacity: {m.capacity_kg} kg.</p>
          <a
            href={`https://shop.example.com/washing-machines/${encodeURIComponent(m.id)}?ref=ecovalue`}
            target="_blank"
            rel="sponsored noopener noreferrer"
            className="mt-5 inline-block text-sm font-bold underline underline-offset-4"
          >
            View <span className="sr-only">{m.brand} {m.model} </span>at retailer (demo affiliate link)
          </a>
        </article>)}</div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_320px]"><div className="rounded-[1.5rem] bg-white p-6 text-forest"><h3 className="mb-6 font-serif text-2xl">Lifetime cost comparison</h3><div className="h-[360px]"><ResponsiveContainer width="100%" height="100%"><LineChart data={result.chart} margin={{left:0,right:20}}><CartesianGrid stroke="#DDE5DC" strokeDasharray="4 4"/><XAxis dataKey="year" unit=" y"/><YAxis tickFormatter={v=>`€${v}`}/><Tooltip formatter={(v)=>euro(Number(v))}/><Legend/> {chartKeys.map((key,i)=><Line key={key} type="monotone" dataKey={key} stroke={colors[i]} strokeWidth={3} dot={false}/>)}</LineChart></ResponsiveContainer></div></div>
          <aside className="rounded-[1.5rem] bg-sage p-7 text-forest"><p className="text-xs font-bold uppercase tracking-widest text-forest/50">Break-even point</p><p className="mt-5 font-serif text-5xl">{result.breakeven.years===null?'—':`${result.breakeven.years.toFixed(1)}y`}</p><p className="mt-3 leading-7">{result.breakeven.years===null?'No clear break-even from the available alternatives.':result.breakeven.within_ownership?`The higher-efficiency machine could repay its premium within your ${years}-year ownership period.`:`The break-even is beyond your ${years}-year ownership period.`}</p><div className="mt-6 border-t border-forest/10 pt-5 text-sm"><p className="opacity-60">Compared machines</p><p className="mt-2 font-bold">{result.breakeven.lower_price_machine.brand} {result.breakeven.lower_price_machine.model}</p><p className="text-center opacity-40">↕</p><p className="font-bold">{result.breakeven.higher_price_machine.brand} {result.breakeven.higher_price_machine.model}</p></div></aside></div>
      </div></section>}
    </main>
  </div>
}

function NumberField({label,value,setValue,suffix,min,max,step=1}:{label:string;value:number;setValue:(v:number)=>void;suffix:string;min:number;max:number;step?:number}){return <label className="block"><span className="mb-2 block text-sm font-bold text-forest/75">{label}</span><div className="flex items-center rounded-xl border border-forest/15 bg-cream px-4 focus-within:border-forest"><input className="w-full bg-transparent py-4 outline-none" type="number" value={value} min={min} max={max} step={step} onChange={e=>setValue(Number(e.target.value))}/><span className="ml-3 whitespace-nowrap text-sm font-semibold text-forest/50">{suffix}</span></div></label>}

export default App
