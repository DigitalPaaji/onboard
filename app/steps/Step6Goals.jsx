'use client'
import { FormCard, Field, TextArea, OptionsGrid, NavBar, SectionIntro } from '../ui'

export default function Step6Goals({ data, update, onNext, onBack, stepNumber, totalSteps }) {
  return (
    <div>
      <SectionIntro stepNum={6} title="What does success look like? 🏆" desc="Tell us what you want to achieve. Be as specific as you can — vague goals lead to vague results." />
      <FormCard icon="🎯" title="Your Goals">
        <Field label="What is your primary goal right now? (Pick one)">
          <OptionsGrid
            options={['Grow followers / brand awareness', 'Generate leads / enquiries', 'Drive sales / footfall', 'Build community / loyalty', 'Launch a new product/location', 'All of the above']}
            selected={data.primaryGoal} onChange={v => update({ primaryGoal: v })}
          />
        </Field>
        <Field label="What does a win look like in the next 3 months?" hint="Give us a specific number or outcome if possible.">
          <TextArea value={data.win3months} onChange={v => update({ win3months: v })} placeholder="e.g. Reach 5,000 followers on Instagram, get 50 leads per month..." />
        </Field>
        <Field label="What's your 1-year vision for this business?">
          <TextArea value={data.vision1yr} onChange={v => update({ vision1yr: v })} placeholder="e.g. Be the go-to healthy beverage brand in Patiala with 3 outlets..." />
        </Field>
        <Field label="Is there anything specific you want to avoid in your marketing?" hint="e.g. religious topics, political associations, certain competitor comparisons.">
          <TextArea value={data.avoidThis} onChange={v => update({ avoidThis: v })} placeholder="We don't want to compare directly to competitor brands. We want to stay positive..." />
        </Field>
      </FormCard>
      <NavBar onBack={onBack} onNext={onNext} stepNumber={stepNumber} totalSteps={totalSteps} nextLabel="Next — Budget →" />
    </div>
  )
}
