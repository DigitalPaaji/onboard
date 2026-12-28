'use client'


export function FormCard({ icon, title, children }) {
  return (
    <div style={{
      background: '#fff', border: '1px solid #E2DEDA',
      borderRadius: 20, padding: '28px 32px', marginBottom: 16,
    }}>
      <h3 style={{
        fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 15, fontWeight: 700,
        color: '#111', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8,
      }}>
        <span style={{
          width: 30, height: 30, background: '#FEF0EA', borderRadius: 8,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, flexShrink: 0,
        }}>{icon}</span>
        {title}
      </h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        {children}
      </div>
    </div>
  )
}

export function OuterFormCard({ children,submit }) {
  return (
    
      <form onSubmit={submit} action="">

        {children}
      </form>
  )
}

export function Field({ label, hint, children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <label style={{ fontSize: 13.5, fontWeight: 600, color: '#111' }}>{label}</label>
      {hint && <div style={{ fontSize: 12, color: '#888', marginTop: -3, lineHeight: 1.4 }}>{hint}</div>}
      {children}
    </div>
  )
}

// ── TextInput ─────────────────────────────────────────────────
export function TextInput({ value, onChange, placeholder, type = 'text',required=false }) {
  return (
    <input
      type={type}
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      style={{
        width: '100%', padding: '11px 14px',
        border: '1.5px solid #E2DEDA', borderRadius: 10,
        fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: '#111',
        outline: 'none', background: '#fff',
        transition: 'border-color 0.2s',
      }}
      required={required}
      onFocus={e => e.target.style.borderColor = '#E8540A'}
      onBlur={e => e.target.style.borderColor = '#E2DEDA'}
    />
  )
}

// ── TextArea ──────────────────────────────────────────────────
export function TextArea({ value, onChange, placeholder,required=false }) {
  return (
    <textarea
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      rows={3}
      style={{
        width: '100%', padding: '11px 14px',
        border: '1.5px solid #E2DEDA', borderRadius: 10,
        fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: '#111',
        outline: 'none', background: '#fff', resize: 'vertical',
        transition: 'border-color 0.2s',
      }}
      required={required}
      onFocus={e => e.target.style.borderColor = '#E8540A'}
      onBlur={e => e.target.style.borderColor = '#E2DEDA'}
    />
  )
}

// ── SelectInput ───────────────────────────────────────────────
export function SelectInput({ value, onChange, options }) {
  return (
    <select
      value={value}
      onChange={e => onChange(e.target.value)}
      style={{
        width: '100%', padding: '11px 14px',
        border: '1.5px solid #E2DEDA', borderRadius: 10,
        fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: '#111',
        background: '#fff', outline: 'none', cursor: 'pointer',
      }}
    >
      <option value=''>Select...</option>
      {options.map(opt => (
        <option key={opt} value={opt}>{opt}</option>
      ))}
    </select>
  )
}

// ── OptionPill (radio or checkbox) ────────────────────────────
export function OptionPill({ label, selected, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        display: 'flex', alignItems: 'center', gap: 9,
        padding: '10px 14px', border: `1.5px solid ${selected ? '#E8540A' : '#E2DEDA'}`,
        borderRadius: 10, cursor: 'pointer',
        background: selected ? '#FEF0EA' : '#fff',
        color: selected ? '#E8540A' : '#444',
        fontWeight: selected ? 600 : 500, fontSize: 13.5,
        transition: 'all 0.15s', userSelect: 'none',
      }}
    >
      <div style={{
        width: 16, height: 16, borderRadius: '50%',
        border: `2px solid ${selected ? '#E8540A' : '#E2DEDA'}`,
        background: selected ? '#E8540A' : 'transparent',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0, fontSize: 10, color: 'white', fontWeight: 700,
      }}>
        {selected ? '✓' : ''}
      </div>
      {label}
    </div>
  )
}

// ── OptionsGrid ───────────────────────────────────────────────
export function OptionsGrid({ options, selected, onChange, multi = false }) {
  const toggle = (val) => {
    if (multi) {
      const arr = Array.isArray(selected) ? selected : []
      onChange(arr.includes(val) ? arr.filter(v => v !== val) : [...arr, val])
    } else {
      onChange(val === selected ? '' : val)
    }
  }
  const isSelected = (val) => multi ? (Array.isArray(selected) && selected.includes(val)) : selected === val

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 10 }}>
      {options.map(opt => (
        <>{opt != "Others" && 
        <OptionPill key={opt} label={opt} selected={isSelected(opt)} onClick={() => toggle(opt)} />
        }
        {opt  == "Others" &&
       <TextInput   placeholder={"Others"}  onChange={(e)=>onChange(e.target.value)}  type= {'text'} />
        }
        </>
      ))}
    </div>
  )
}

// ── TwoCol ────────────────────────────────────────────────────
export function TwoCol({ children }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
      {children}
    </div>
  )
}

// ── NavBar ────────────────────────────────────────────────────
export function NavBar({ onBack, onNext, stepNumber, totalSteps, nextLabel }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      marginTop: 28, paddingTop: 24, borderTop: '1px solid #E2DEDA',
    }}>
      {onBack ? (
        <button
          onClick={onBack}
          style={{
            padding: '11px 22px', border: '1.5px solid #E2DEDA', borderRadius: 10,
            background: '#fff', fontFamily: "'DM Sans', sans-serif", fontSize: 14,
            fontWeight: 600, color: '#444', cursor: 'pointer',
          }}
        >← Back</button>
      ) : <div />}
      <span style={{ fontSize: 13, color: '#888' }}>{stepNumber} of {totalSteps}</span>
      <button
        onClick={onNext}
        style={{
          padding: '12px 28px', border: 'none', borderRadius: 10, background: '#E8540A',
          fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 700,
          color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8,
        }}
      >
        {nextLabel || 'Next →'}
      </button>
    </div>
  )
}

// ── SectionIntro ──────────────────────────────────────────────
export function SectionIntro({ stepNum, title, desc }) {
  return (
    <div style={{ marginBottom: 32 }}>
      <div style={{ fontSize: 11, letterSpacing: '2.5px', textTransform: 'uppercase', color: '#E8540A', fontWeight: 600, marginBottom: 10 }}>
        Step {stepNum} of 9
      </div>
      <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 'clamp(22px, 4vw, 30px)', fontWeight: 800, color: '#111', lineHeight: 1.2, marginBottom: 10 }}>
        {title}
      </div>
      <div style={{ fontSize: 15, color: '#444', lineHeight: 1.6, maxWidth: 540 }}>{desc}</div>
    </div>
  )
}
