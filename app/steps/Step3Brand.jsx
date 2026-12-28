'use client'
import { FormCard, Field, TextInput, TextArea, OptionsGrid, NavBar, SectionIntro, OuterFormCard } from '../ui'

export default function Step3Brand({ data, update, onNext, onBack, stepNumber, totalSteps }) {
  return (
    <div>
      <SectionIntro stepNum={3} title="Your brand's personality 🎨" desc="Every great brand has a personality. Help us understand how you want to be seen and felt." />
      <OuterFormCard submit={onNext}>
      <FormCard icon="✨" title="Brand Feel">
        <Field label="How would you describe your brand's personality? (Pick up to 3)">
          <OptionsGrid
            multi
            options={['Fun & Playful', 'Professional', 'Trustworthy', 'Bold & Edgy', 'Warm & Friendly', 'Premium / Luxurious', 'Natural & Earthy', 'Young & Trendy', 'Minimal & Clean', 'Traditional / Rooted']}
            selected={data.brandPersonality} onChange={v => update({ brandPersonality: v })}
          />
        </Field>
        <Field label="Do you have existing brand colors?" hint="Share hex codes or color names — or say 'Not decided yet'.">
          <TextInput value={data.brandColors} onChange={v => update({ brandColors: v })} placeholder="e.g. Green #2D6A4F, Saffron #FF9933 — or 'Not decided yet'" />
        </Field>
        <Field label="Do you have an existing logo?">
          <OptionsGrid
            options={['Yes, finalized', 'Yes, but needs update', 'No, need one']}
            selected={data.logoStatus} onChange={v => update({ logoStatus: v })}
          />
        </Field>
            <Field label="Do you have existing brand fonts? " hint="Share hex codes or color names — or say 'Not decided yet'.">
          <TextInput value={data.brandfont} onChange={v => update({ brandfont: v })} placeholder="e.g. Sans, Roboto Serif, Poppins — or 'Not decided yet'" />
        </Field>
        <Field label="Are there any brands whose style you admire?" hint="Could be competitors or completely different industries.">
          <TextArea value={data.brandAdmire} onChange={v => update({ brandAdmire: v })} placeholder="e.g. Raw Pressery for their clean packaging, Paper Boat for their storytelling..." />
        </Field>
        <Field label="What should people feel when they see your brand?">
          <TextInput value={data.brandFeel} onChange={v => update({ brandFeel: v })} placeholder="e.g. Fresh, trustworthy, like something good for me..." />
        </Field>
      </FormCard>
      <NavBar onBack={onBack}  stepNumber={stepNumber} totalSteps={totalSteps} nextLabel="Next — Social Media →" />
    </OuterFormCard>
    </div>
  )
}
