import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { getBazi, type BaziResult } from '../data/lunar'

const HOURS = [
  { label: '子时 (23-1)', v: 0 }, { label: '丑时 (1-3)', v: 2 },
  { label: '寅时 (3-5)', v: 4 }, { label: '卯时 (5-7)', v: 6 },
  { label: '辰时 (7-9)', v: 8 }, { label: '巳时 (9-11)', v: 10 },
  { label: '午时 (11-13)', v: 12 }, { label: '未时 (13-15)', v: 14 },
  { label: '申时 (15-17)', v: 16 }, { label: '酉时 (17-19)', v: 18 },
  { label: '戌时 (19-21)', v: 20 }, { label: '亥时 (21-23)', v: 22 },
]

const FIELD_CLS =
  'w-full bg-[rgba(8,12,22,.7)] border border-[rgba(232,200,119,.14)] rounded-xl px-3 py-2.5 text-ink/90 text-sm text-center outline-none transition-colors focus:border-[rgba(232,200,119,.5)] appearance-none'

function NumField({ label, value, step = 1, onChange }: {
  label: string
  value: number
  step?: number
  onChange: (n: number) => void
}) {
  return (
    <label className="block">
      <span className="block text-muted/55 text-[10px] tracking-[2px] mb-1.5 text-center">{label}</span>
      <input
        type="number"
        step={step}
        className={FIELD_CLS}
        value={value}
        onChange={(e) => onChange(+e.target.value)}
      />
    </label>
  )
}

export function Bazi() {
  const today = new Date()
  const [year, setYear] = useState(today.getFullYear() - 30)
  const [month, setMonth] = useState(6)
  const [day, setDay] = useState(15)
  const [hour, setHour] = useState(10)
  const [result, setResult] = useState<BaziResult | null>(null)

  const doCalc = () => {
    setResult(getBazi(new Date(year, month - 1, day, hour, 0, 0)))
  }

  const pillars = useMemo(() => {
    if (!result) return []
    return [
      { label: '年柱', gz: result.year, naYin: result.yearNaYin, wx: result.yearWuXing, shi: result.shiShenGan[0] },
      { label: '月柱', gz: result.month, naYin: result.monthNaYin, wx: result.monthWuXing, shi: result.shiShenGan[1] },
      { label: '日柱', gz: result.day, naYin: result.dayNaYin, wx: result.dayWuXing, shi: '日主' },
      { label: '时柱', gz: result.time, naYin: result.timeNaYin, wx: result.timeWuXing, shi: result.shiShenGan[3] },
    ]
  }, [result])

  return (
    <div className="page-shell">
      <div className="page-head">
        <h1>八字排盘</h1>
        <p>生辰四柱 · 五行纳音</p>
      </div>

      <div className="panel px-4 py-4 mb-6">
        <div className="grid grid-cols-3 gap-2.5">
          <NumField label="出生年" value={year} onChange={setYear} />
          <NumField label="月" value={month} onChange={setMonth} />
          <NumField label="日" value={day} onChange={setDay} />
        </div>

        <label className="block mt-3">
          <span className="block text-muted/55 text-[10px] tracking-[2px] mb-1.5">出生时辰</span>
          <select
            className={`${FIELD_CLS} text-left`}
            value={hour}
            onChange={(e) => setHour(+e.target.value)}
          >
            {HOURS.map((h) => (
              <option key={h.v} value={h.v} className="bg-[#0c1220]">{h.label}</option>
            ))}
          </select>
        </label>

        <button
          onClick={doCalc}
          className="w-full mt-4 py-3 rounded-xl font-calligraphy text-[15px] tracking-[6px] text-[#1a1206] active:scale-[.985] transition-transform"
          style={{
            background: 'linear-gradient(160deg, #e9cb87 0%, #cbab63 100%)',
            boxShadow: '0 10px 24px -16px rgba(232,200,119,.8), inset 0 1px 0 rgba(255,255,255,.32)',
          }}
        >
          排盘
        </button>
      </div>

      {result && (
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
          <div className="section-title">
            <span>四柱</span>
            <span className="text-muted/50 text-[10px] tracking-[1px] -ml-0.5">{result.animal}年</span>
          </div>

          {/* 四柱：竖排干支 */}
          <div className="grid grid-cols-4 gap-2">
            {pillars.map((p) => (
              <div
                key={p.label}
                className={`panel px-1 py-3 text-center ${p.label === '日柱' ? 'border-[rgba(232,200,119,.36)]' : ''}`}
              >
                <div className="text-muted/50 text-[9px] tracking-[2px] mb-2">{p.label}</div>
                <div className="font-calligraphy text-gold text-[26px] leading-[1.12] tracking-[2px] flex flex-col items-center">
                  <span>{p.gz[0]}</span>
                  <span>{p.gz[1]}</span>
                </div>
                <div className="mt-2.5 pt-2 border-t border-[rgba(232,200,119,.08)]">
                  <div className="text-ink/60 text-[9px] tracking-[1px]">{p.wx}</div>
                  <div className="text-muted/45 text-[8px] mt-1">{p.naYin}</div>
                </div>
                <div className="mt-2 text-[8px] px-1 py-0.5 rounded bg-[rgba(111,179,160,.1)] text-[#a9cec4] tracking-[1px] inline-block">
                  {p.shi}
                </div>
              </div>
            ))}
          </div>

          <div className="panel mt-4 px-4 py-4">
            <div className="flex items-center justify-between">
              <span className="text-muted/55 text-[10px] tracking-[2px]">日主</span>
              <span className="font-calligraphy text-gold text-xl tracking-[2px]">{result.dayMaster}</span>
            </div>
            <div className="mt-3 pt-3 border-t border-[rgba(232,200,119,.08)] flex items-center justify-between">
              <span className="text-muted/55 text-[10px] tracking-[2px] shrink-0">十神</span>
              <span className="text-ink/70 text-[11px] tracking-[1px] text-right">
                {result.shiShenGan.filter((_, i) => i !== 2).join(' · ')}
              </span>
            </div>
          </div>

          <div className="text-muted/40 text-[10px] leading-relaxed mt-6 text-center tracking-[1px]">
            依传统历法规则排定 · 仅供民俗文化参考
          </div>
        </motion.div>
      )}
    </div>
  )
}
