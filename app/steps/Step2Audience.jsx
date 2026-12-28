'use client'
import { FormCard, Field, SelectInput, TextInput, TextArea, TwoCol, OptionsGrid, NavBar, SectionIntro, OuterFormCard } from '../ui'

export default function Step2Audience({ data, update, onNext, onBack, stepNumber, totalSteps }) {
  return (
    <div>
      <SectionIntro stepNum={2} title="Who are your customers? 🎯" desc="The better we understand your audience, the better we can speak directly to them." />
      <OuterFormCard submit={onNext}>
      <FormCard icon="👥" title="Your Ideal Customer">
        <TwoCol>
          <Field label="Age Range">
            <SelectInput value={data.ageRange} onChange={v => update({ ageRange: v })} options={[
              '13 – 18 (Teens)', '18 – 25 (Young Adults)', '25 – 35 (Millennials)',
              '35 – 50 (Gen X)', '50+ (Seniors)', 'Mixed / All ages',
            ]} />
          </Field>
          <Field label="Gender">
            <SelectInput value={data.gender} onChange={v => update({ gender: v })} options={[
              'Mostly Male', 'Mostly Female', 'Equal Mix', 'Not relevant',
            ]} />
          </Field>
        </TwoCol>

<Field label="What is Your business model?">
          <OptionsGrid
            options={['B2B', 'B2C', 'C2C)', 'C2B']}
            selected={data.bizmodel} onChange={v => update({ bizmodel: v })}
          />
        </Field>

        <Field label="Where are your customers located?" hint="City, state, national, or international?">
          <TextInput value={data.custLocation} onChange={v => update({ custLocation: v })} placeholder="City, state, national, or international" />
        </Field>
        <Field label="What is their income / lifestyle level?">
          <OptionsGrid
            options={['Budget-conscious', 'Middle class', 'Upper-middle', 'Premium / Luxury']}
            selected={data.incomeLevel} onChange={v => update({ incomeLevel: v })}
          />
        </Field>
        <Field label="What problem does your product/service solve for them? *" hint="Think about the pain or need your customer has before they find you.">
          <TextArea required={true} value={data.custProblem} onChange={v => update({ custProblem: v })} placeholder="They want healthy, natural drinks without artificial preservatives..." />
        </Field>

        <Field label="What do your customers care about most? (Select all that apply)">
          <OptionsGrid
            multi
            options={['Price / Value', 'Quality', 'Health & wellness', 'Convenience', 'Status / Prestige', 'Local / Authentic', 'Sustainability', 'Trust / Reviews',"Others"]}
            selected={data.custValues} onChange={v => update({ custValues: v })}
          />
        </Field>


      </FormCard>
      <NavBar onBack={onBack}  stepNumber={stepNumber} totalSteps={totalSteps} nextLabel="Next — Brand Identity →" />
    </OuterFormCard>
    </div>
  )
}
