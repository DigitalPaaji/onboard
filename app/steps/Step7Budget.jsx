'use client'
import { FormCard, Field, OptionsGrid, NavBar, SectionIntro } from '../ui'

const BUDGET_OPTIONS = [
  // { label: 'Under ₹10K',   sub: 'Starter',    value: 'Under ₹10,000' },
  // { label: '₹10K – ₹25K', sub: 'Growth',      value: '₹10,000 – ₹25,000' },
  { label: '₹25K – ₹50K', sub: 'Accelerate',  value: '₹25,000 – ₹50,000' },
  { label: '₹50K – ₹1L',  sub: 'Scale',       value: '₹50,000 – ₹1,00,000' },
  { label: '₹1L+',         sub: 'Enterprise',  value: 'Above ₹1,00,000' },
  { label: 'Not sure',     sub: "We'll guide", value: 'Not sure yet' },
]

export default function Step7Budget({ data, update, onNext, onBack, stepNumber, totalSteps }) {
  return (
    <div>
      <SectionIntro stepNum={7} title="Let's talk budget 💰" desc="No pressure — we work with all ranges. This helps us recommend the right package for you." />
      <FormCard icon="💳" title="Monthly Marketing Budget">
        <Field label="What's your monthly budget for digital marketing? (Agency fees + ads)">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: 10 }}>
            {BUDGET_OPTIONS.map(opt => (
              <div
                key={opt.value}
                onClick={() => update({ budget: opt.value })}
                style={{
                  padding: '14px 16px', border: `1.5px solid ${data.budget === opt.value ? '#E8540A' : '#E2DEDA'}`,
                  borderRadius: 12, cursor: 'pointer', textAlign: 'center',
                  background: data.budget === opt.value ? '#FEF0EA' : '#fff',
                  transition: 'all 0.15s',
                }}
              >
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 15, fontWeight: 700, color: data.budget === opt.value ? '#E8540A' : '#111', marginBottom: 3 }}>{opt.label}</div>
                <div style={{ fontSize: 11, color: '#888' }}>{opt.sub}</div>
              </div>
            ))}
          </div>
        </Field>
        <Field label="Do you want to run paid ads (Facebook/Instagram/Google)?">
          <OptionsGrid
            options={['Yes, definitely', 'Maybe later', 'Organic only for now', 'Not sure']}
            selected={data.wantAds} onChange={v => update({ wantAds: v })}
          />
        </Field>
        <Field label="How flexible is your budget?">
          <OptionsGrid
            options={['Fixed — cannot change', 'Slightly flexible', 'Flexible if results justify']}
            selected={data.budgetFlex} onChange={v => update({ budgetFlex: v })}
          />
        </Field>
         <Field label="Have you run any paid ads before?">
                  <OptionsGrid
                    options={['Yes, regularly', 'Tried once or twice', 'No, never']}
                    selected={data.paidAdsBefore} onChange={v => update({ paidAdsBefore: v })}
                  />
                </Field>
                 <Field label="Do you have any specific target location?">
                  <OptionsGrid
                    options={['Yes','No']}
                    selected={data.target_location} onChange={v => update({ target_location: v })}
                  />
                </Field>
      </FormCard>
      <NavBar onBack={onBack} onNext={onNext} stepNumber={stepNumber} totalSteps={totalSteps} nextLabel="Next — Content →" />
    </div>
  )
}
