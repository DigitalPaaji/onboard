'use client'

export default function SuccessPage({ data, onReset }) {

  const downloadSummary = () => {
    const lines = [
      'DIGITAL PAAJI — CLIENT ONBOARDING SUMMARY',
      `Business: ${data.bizName}`,
      `Date: ${new Date().toLocaleDateString('en-IN')}`,
      '─'.repeat(50),
      '',
      `Owner Name: ${data.ownerName}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone}`,
      `City: ${data.city}`,
      `Website: ${data.website}`,
      `Business Description: ${data.bizDesc}`,
      `Business Age: ${data.bizAge}`,
      '',
      `Target Age Range: ${data.ageRange}`,
      `Customer Location: ${data.custLocation}`,
      `Income Level: ${data.incomeLevel}`,
      `Customer Values: ${Array.isArray(data.custValues) ? data.custValues.join(', ') : data.custValues}`,
      `Customer Problem: ${data.custProblem}`,
      '',
      `Brand Personality: ${Array.isArray(data.brandPersonality) ? data.brandPersonality.join(', ') : data.brandPersonality}`,
      `Brand Colors: ${data.brandColors}`,
      `Logo Status: ${data.logoStatus}`,
      `Brand Feel: ${data.brandFeel}`,
      `Brands Admired: ${data.brandAdmire}`,
      '',
      `Active Platforms: ${Array.isArray(data.platforms) ? data.platforms.join(', ') : data.platforms}`,
      `Social Handles: ${data.handles}`,
      `Current Followers: ${data.followers}`,
      `Posting Frequency: ${data.postFreq}`,
      `Paid Ads Before: ${data.paidAdsBefore}`,
      `What Has Worked: ${data.whatWorked}`,
      '',
      `Competitors: ${data.competitors}`,
      `Competitor Strengths: ${data.compBetter}`,
      `Your Strengths: ${data.youBetter}`,
      `USP: ${data.usp}`,
      '',
      `Primary Goal: ${data.primaryGoal}`,
      `Win in 3 Months: ${data.win3months}`,
      `1-Year Vision: ${data.vision1yr}`,
      `Things to Avoid: ${data.avoidThis}`,
      '',
      `Monthly Budget: ${data.budget}`,
      `Want Paid Ads: ${data.wantAds}`,
      `Budget Flexibility: ${data.budgetFlex}`,
      '',
      `Content Types: ${Array.isArray(data.contentTypes) ? data.contentTypes.join(', ') : data.contentTypes}`,
      `Content Language: ${data.contentLang}`,
      `Content Assets: ${data.contentAssets}`,
      `No-Go Content: ${data.noContent}`,
      `Inspiration Accounts: ${data.inspoAccounts}`,
      '',
      `Preferred Comms Channel: ${data.commChannel}`,
      `Update Frequency: ${data.updateFreq}`,
      `Approval Preference: ${data.approval}`,
      `Marketing Knowledge (1–5): ${data.mktgKnowledge}`,
      `Anything Else: ${data.anythingElse}`,
    ]
    const blob = new Blob([lines.join('\n')], { type: 'text/plain' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `${data.bizName || 'Client'}_Onboarding_DigitalPaaji.txt`
    a.click()
  }

  const summaryRows = [
    ['Business Name', data.bizName],
    ['Owner',         data.ownerName],
    ['Location',      data.city],
    ['Target Age',    data.ageRange],
    ['Primary Goal',  data.primaryGoal],
    ['Budget',        data.budget],
    ['Platforms',     Array.isArray(data.platforms) ? data.platforms.join(', ') : data.platforms],
    ['USP',           data.usp],
  ]

  return (
    <div style={{ textAlign: 'center', padding: '60px 20px', fontFamily: "'DM Sans', sans-serif" }}>
      <div style={{ width: 72, height: 72, background: '#E8F9F2', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, margin: '0 auto 24px' }}>🎉</div>

      <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 28, fontWeight: 800, marginBottom: 12 }}>
        We've got everything we need!
      </h2>
      <p style={{ fontSize: 15, color: '#444', maxWidth: 420, margin: '0 auto 32px', lineHeight: 1.6 }}>
        Thank you for taking the time to fill this out. The Digital Paaji team will review your answers and get back to you within 24 hours with a personalised plan.
      </p>

      <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 40 }}>
        <button
          onClick={downloadSummary}
          style={{ background: '#E8540A', color: '#fff', border: 'none', padding: '13px 28px', borderRadius: 10, fontFamily: 'inherit', fontSize: 14, fontWeight: 700, cursor: 'pointer' }}
        >⬇ Download Summary</button>
        <button
          onClick={onReset}
          style={{ background: '#fff', color: '#444', border: '1.5px solid #E2DEDA', padding: '13px 28px', borderRadius: 10, fontFamily: 'inherit', fontSize: 14, fontWeight: 600, cursor: 'pointer' }}
        >↩ Fill Again</button>
      </div>

      <div style={{ background: '#fff', border: '1px solid #E2DEDA', borderRadius: 16, padding: '28px 32px', textAlign: 'left', maxWidth: 580, margin: '0 auto' }}>
        <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 15, fontWeight: 700, marginBottom: 16 }}>📋 Your Answers at a Glance</h3>
        {summaryRows.map(([k, v]) => v ? (
          <div key={k} style={{ display: 'flex', gap: 12, marginBottom: 10, fontSize: 13.5 }}>
            <span style={{ color: '#888', minWidth: 150, flexShrink: 0 }}>{k}</span>
            <span style={{ color: '#111', fontWeight: 500 }}>{v}</span>
          </div>
        ) : null)}
      </div>
    </div>
  )
}
