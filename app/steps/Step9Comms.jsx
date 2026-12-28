'use client'
import { FormCard, Field, TextArea, OptionsGrid, NavBar, SectionIntro, TextInput } from '../ui'

const SCALE = ['1', '2', '3', '4', '5']

export default function Step9Comms({ data, update, onNext, onBack, stepNumber, totalSteps }) {
  return (
    <div>
      <SectionIntro stepNum={9} title="How should we work together? 🤝" desc="Last step! Help us understand how you like to communicate so we can build the smoothest working relationship." />
      <FormCard icon="💬" title="Working Style">
        <Field label="How do you prefer to communicate with us?">
          <OptionsGrid
            options={['WhatsApp', 'Email', 'Phone / Video call', 'In-person meetings', 'Mix of all']}
            selected={data.commChannel} onChange={v => update({ commChannel: v })}
          />
        </Field>
        <Field label="How often do you want to receive updates?">
          <OptionsGrid
            options={['Daily check-ins', 'Weekly summaries', 'Monthly reports only', 'Only when something important happens']}
            selected={data.updateFreq} onChange={v => update({ updateFreq: v })}
          />
        </Field>
        <Field label="How involved do you want to be in content approval?">
          <OptionsGrid
            options={['Approve every post before publishing', 'Approve weekly in a batch', 'Trust your team, minimal involvement']}
            selected={data.approval} onChange={v => update({ approval: v })}
          />
        </Field>
        <Field label="How would you rate your digital marketing knowledge?" hint="1 = Complete beginner, 5 = Very comfortable">
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            {SCALE.map(n => (
              <button
                key={n}
                onClick={() => update({ mktgKnowledge: n })}
                style={{
                  width: 44, height: 44, borderRadius: 10,
                  border: `1.5px solid ${data.mktgKnowledge === n ? '#E8540A' : '#E2DEDA'}`,
                  background: data.mktgKnowledge === n ? '#E8540A' : '#fff',
                  color: data.mktgKnowledge === n ? '#fff' : '#444',
                  fontSize: 15, fontWeight: 700, cursor: 'pointer',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                }}
              >{n}</button>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#888', marginTop: 6 }}>
            <span>Beginner</span><span>Expert</span>
          </div>
        </Field>
        <Field label="Anything else you'd like us to know before we get started?">
          <TextArea value={data.anythingElse} onChange={v => update({ anythingElse: v })} placeholder="e.g. We're launching a new outlet in June. We have a big sale coming up in October..." />
        </Field>


     {/* <Field label="Who will be the point of contact for approvals? (If any)">
          <TextArea value={data.contact_for_approvals} onChange={v => update({ contact_for_approvals: v })} placeholder="e.g. We're launching a new outlet in June. We have a big sale coming up in October..." />
        </Field> */}
 <Field label="Who will be the point of contact for approvals? (If any)">
          <TextInput required={true} value={data.contact_for_approvals} onChange={v => update({ contact_for_approvals: v })} placeholder="" />
        </Field>

      </FormCard>
      <NavBar
        onBack={onBack} onNext={onNext}
        stepNumber={stepNumber} totalSteps={totalSteps}
        nextLabel="✅ Submit Questionnaire"
      />
    </div>
  )
}
