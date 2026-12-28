'use client'
import { FormCard, Field, TextInput, TextArea, OptionsGrid, NavBar, SectionIntro } from '../ui'

export default function Step8Content({ data, update, onNext, onBack, stepNumber, totalSteps }) {
  return (
    <div>
      <SectionIntro stepNum={8} title="What kind of content do you love? 🎬" desc="This helps us plan a content style that feels right for your brand and your audience." />
      <FormCard icon="🖼️" title="Content Style">
        <Field label="What types of content do you want to create? (Select all you're open to)">
          <OptionsGrid
            multi
            options={['Product photos', 'Reels / Short videos', 'Behind the scenes', 'Customer testimonials', 'Educational / Tips', 'Offers / Promotions', 'Festivals / Events', 'Memes / Trendy', 'Founder story / Personal', 'Influencer collaborations']}
            selected={data.contentTypes} onChange={v => update({ contentTypes: v })}
          />
        </Field>
        <Field label="What language should your content be in?">
          <OptionsGrid
            options={['English only', 'Hindi only', 'Punjabi only', 'Hindi-English mix', 'Punjabi-English mix', 'Flexible / Depends on content']}
            selected={data.contentLang} onChange={v => update({ contentLang: v })}
          />
        </Field>
        <Field label="Do you have photos/videos of your products or team?">
          <OptionsGrid
            options={['Yes, plenty', 'Some, but need more', 'No, need a shoot']}
            selected={data.contentAssets} onChange={v => update({ contentAssets: v })}
          />
        </Field>
         <Field label="Are you comfortable showcasing videos of your founder/team?">
          <OptionsGrid
            options={['Yes', 'No']}
            selected={data.showcasing_videos} onChange={v => update({ showcasing_videos: v })}
          />
        </Field>
        <Field label="Are there any topics you never want us to post about?">
          <TextInput value={data.noContent} onChange={v => update({ noContent: v })} placeholder="e.g. Political topics, direct competitor mentions..." />
        </Field>
        <Field label="Share 2–3 social media accounts you admire (any industry)" hint="We'll use these as reference for visual style, tone, or content ideas.">
          <TextArea value={data.inspoAccounts} onChange={v => update({ inspoAccounts: v })} placeholder="We'll use these as reference for visual style, tone, or content ideas." />
        </Field>
      </FormCard>
      <NavBar onBack={onBack} onNext={onNext} stepNumber={stepNumber} totalSteps={totalSteps} nextLabel="Next — Communication →" />
    </div>
  )
}
