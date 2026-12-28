'use client'
import { FormCard, Field, TextArea, NavBar, SectionIntro } from '../ui'

export default function Step5Competitors({ data, update, onNext, onBack, stepNumber, totalSteps }) {
  return (
    <div>
      <SectionIntro stepNum={5} title="Who else is in your space? 🔍" desc="Understanding your competition helps us position you to stand out — not just be another option." />
      <FormCard icon="🏁" title="Competitive Landscape">
        <Field label="Share the links of your top 2-3 competitors?" hint="Include local competitors and any bigger brands you're compared to.">
          <TextArea value={data.competitors} onChange={v => update({ competitors: v })} placeholder="Include local competitors and any bigger brands you're compared to." />
        </Field>
        <Field label="What do competitors do better than you right now?" hint="Honest answers help us build a smarter strategy.">
          <TextArea value={data.compBetter} onChange={v => update({ compBetter: v })} placeholder="They have more followers, better packaging, more reviews online..." />
        </Field>
        {/* <Field label="What do YOU do better than them?">
          <TextArea value={data.youBetter} onChange={v => update({ youBetter: v })} placeholder="Our product is 100% natural, made fresh locally, and better priced..." />
        </Field> */}
        <Field label="What makes you genuinely different? (Your USP)" hint="This is what we'll build your content strategy around.">
          <TextArea value={data.usp} onChange={v => update({ usp: v })} placeholder="We're the only brand in Patiala using no preservatives and offering seasonal specials..." />
        </Field>
      </FormCard>
      <NavBar onBack={onBack} onNext={onNext} stepNumber={stepNumber} totalSteps={totalSteps} nextLabel="Next — Goals →" />
    </div>
  )
}
