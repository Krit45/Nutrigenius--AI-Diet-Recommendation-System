import { useState } from 'react';
import { FOODS, MEALS, type PlanResult, type Profile } from '@ng/shared';

const init: Profile = { age: 28, sex: 'm', heightCm: 172, weightKg: 70, activity: 1.375, goal: 'balanced', diet: 'vegetarian', allergies: [] };

export function App() {
  const [p, setP] = useState<Profile>(init);
  const [res, setRes] = useState<PlanResult | null>(null);
  const [err, setErr] = useState('');
  async function generate() {
    setErr(''); setRes(null);
    const r = await fetch('/api/v1/plans/preview', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(p) });
    const j = await r.json();
    if (!j.success) return setErr(j.error.message);
    setRes(j.data);
  }
  return (
    <main style={{ maxWidth: 760, margin: '0 auto', padding: 24, fontFamily: 'Manrope, system-ui, sans-serif', color: '#19251F' }}>
      <h1>NutriGenius AI</h1>
      <label>Age <input type="number" value={p.age} onChange={(e) => setP({ ...p, age: +e.target.value })} /></label>{' '}
      <label>Diet <select value={p.diet} onChange={(e) => setP({ ...p, diet: e.target.value as Profile['diet'] })}>
        {['vegan', 'vegetarian', 'eggetarian', 'pescatarian', 'non-vegetarian'].map((d) => <option key={d}>{d}</option>)}</select></label>{' '}
      <button onClick={generate}>Generate 7-day plan</button>
      {err && <p role="alert">{err}</p>}
      {res?.ok && (<>
        <p>Target: {res.targets.kcal} kcal/day (estimate)</p>
        <ul>{res.days[0]!.map((m) => { const d = MEALS.find((x) => x.id === m.mealId)!; return <li key={m.mealId}>{d.name}: {Math.round(m.nutrition.kcal)} kcal ({d.items.map((i) => FOODS[i.foodId]!.name).join(', ')})</li>; })}</ul>
        {res.notes.map((n) => <p key={n}><small>{n}</small></p>)}
      </>)}
    </main>
  );
}
