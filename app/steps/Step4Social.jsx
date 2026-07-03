'use client'
import { FormCard, Field, TextArea, SelectInput, OptionsGrid, NavBar, SectionIntro } from '../ui'

export default function Step4Social({ data, update, onNext, onBack, stepNumber, totalSteps }) {
  return (
    <div>
      <SectionIntro stepNum={4} title="Where are you online right now? 📱" desc="No judgment — we just want to understand your starting point so we can plan realistically." />
      <FormCard icon="📊" title="Current Social Presence">
        <Field label="Which platforms are you currently active on? (Select all)">
          <OptionsGrid
            multi
            options={['Instagram', 'Facebook', 'YouTube', 'LinkedIn', 'WhatsApp Business', 'Google My Business', 'Twitter / X', 'None yet']}
            selected={data.platforms} onChange={v => update({ platforms: v })}
          />
        </Field>
        <Field label="Share your social media handles (if any)" hint="Paste links or @handles. We'll audit them.">
          <TextArea value={data.handles} onChange={v => update({ handles: v })} placeholder="Instagram: @yourbrand&#10;Facebook: facebook.com/yourbrand" />
        </Field>
        <Field label="Roughly how many followers do you have total?">
          <SelectInput value={data.followers} onChange={v => update({ followers: v })} options={[
            '0 – 500', '500 – 2,000', '2,000 – 10,000', '10,000 – 50,000', '50,000+',
          ]} />
        </Field>
        <Field label="How often are you currently posting?">
          <SelectInput value={data.postFreq} onChange={v => update({ postFreq: v })} options={[
            'Daily', '3–5 times a week', '1–2 times a week',
            'A few times a month', 'Rarely / Inconsistently', 'Not posting yet',
          ]} />
        </Field>
        <Field label="What has worked well for you on social media so far?" hint="It's fine to say 'nothing yet' — that's useful info too!">
          <TextArea value={data.whatWorked} onChange={v => update({ whatWorked: v })} placeholder="Our product photos with prices do well. Reels haven't taken off yet..." />
        </Field>
        <Field label="Have you run any paid ads before?">
          <OptionsGrid
            options={['Yes, regularly', 'Tried once or twice', 'No, never']}
            selected={data.paidAdsBefore} onChange={v => update({ paidAdsBefore: v })}
          />
        </Field>
      </FormCard>
      <NavBar onBack={onBack} onNext={onNext} stepNumber={stepNumber} totalSteps={totalSteps} nextLabel="Next — Competitors →" />
    </div>
  )
}
