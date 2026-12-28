'use client'
import { OuterFormCard } from '../ui'
import { FormCard, Field, TextInput, TextArea, SelectInput, TwoCol, NavBar, SectionIntro } from '../ui'

export default function Step1Basics({ data, update, onNext, onBack, stepNumber, totalSteps }) {
  return (
    <div>
      <SectionIntro stepNum={1} title="Let's start with the basics 👋" desc="Tell us a little about your business. This helps us understand who you are before we dive into strategy." />
      <OuterFormCard submit={onNext}>
      <FormCard icon="🏢" title="Your Business">
        <TwoCol>
          <Field label="Business / Brand Name *">
            <TextInput required={true} value={data.bizName} onChange={v => update({ bizName: v })} placeholder="Business / Brand Name *" />
          </Field>
          <Field label="Your Name *">
            <TextInput required={true} value={data.ownerName} onChange={v => update({ ownerName: v })} placeholder="Your Name *" />
          </Field>
        </TwoCol>
   <Field label="Designation *">
          <TextInput type="text" required={true} value={data.designation } onChange={v => update({ dsignation : v })} placeholder="Designation ...." />
        </Field>

        <TwoCol>
          <Field label="Email Address *">
            <TextInput required={true} type="email" value={data.email} onChange={v => update({ email: v })} placeholder="you@business.com" />
          </Field>
          <Field label="WhatsApp / Phone *">
            <TextInput required={true}  type="tel" value={data.phone} onChange={v => update({ phone: v })} placeholder="+91 98765 43210" />
          </Field>
        </TwoCol>
        <Field label="Business Website (if any)">
          <TextInput type="url" value={data.website} onChange={v => update({ website: v })} placeholder="https://yourbusiness.com" />
        </Field>
        <Field label="City / Location *">
          <TextInput required={true} value={data.city} onChange={v => update({ city: v })} placeholder="City / Location *" />
        </Field>
        <Field label="What does your business do? *" hint="Describe in 2–3 sentences. Keep it simple!">
          <TextArea required={true} value={data.bizDesc} onChange={v => update({ bizDesc: v })} placeholder="We sell handcrafted natural beverages and frozen desserts made from seasonal fruits..." />
        </Field>
        <Field label="How long have you been in business?">
          <SelectInput value={data.bizAge} onChange={v => update({ bizAge: v })} options={[
            'Just starting out (under 6 months)', '6 months – 1 year',
            '1 – 3 years', '3 – 5 years', 'More than 5 years',
          ]} />
        </Field>
      </FormCard>

      <NavBar onBack={onBack}  stepNumber={stepNumber} totalSteps={totalSteps} nextLabel="Next — Target Audience →" />
    </OuterFormCard>
    </div>
  )
}
