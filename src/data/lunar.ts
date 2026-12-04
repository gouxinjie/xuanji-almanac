import { Solar } from 'lunar-javascript'
import { termByName, type SolarTermInfo } from './solarTerms'

export interface DayAlmanac {
  date: Date
  solarY: number
  solarM: number
  solarD: number
  week: string
  lunarMonth: string
  lunarMonthCN: string
  lunarDay: string
  lunarYear: string
  yearGZ: string
  monthGZ: string
  dayGZ: string
  timeGZ: string
  animal: string
  yi: string[]
  ji: string[]
  chong: string
  sha: string
  pengZuGan: string
  pengZuZhi: string
  jiShen: string[]
  xiongSha: string[]
  fuPos: string
  caiPos: string
  xiPos: string
  fuGua: string
  caiGua: string
  xiGua: string
  tianShen: string
  tianShenLuck: string
  naYin: string
  jieQi: string
  isHuangDao: boolean
}

const WEEK = ['日', '一', '二', '三', '四', '五', '六']
const GAN = '甲乙丙丁戊己庚辛壬癸'
const HUANGDAO = ['青龙', '明堂', '金匮', '天德', '玉堂', '司命']

function getLunar(date: Date) {
  return Solar.fromYmd(date.getFullYear(), date.getMonth() + 1, date.getDate()).getLunar()
}

export function getDayAlmanac(date: Date): DayAlmanac {
  const l = getLunar(date)
  const dayGZ = l.getDayInGanZhi()
  const tianShen = l.getDayTianShen()
  return {
    date,
    solarY: date.getFullYear(),
    solarM: date.getMonth() + 1,
    solarD: date.getDate(),
    week: WEEK[date.getDay()],
    lunarMonth: l.getMonth() > 0 ? `${l.getMonth()}月` : '正月',
    lunarMonthCN: l.getMonthInChinese(),
    lunarDay: lunarDayCN(l.getDay()),
    lunarYear: l.getYearInGanZhi(),
    yearGZ: l.getYearInGanZhi(),
    monthGZ: l.getMonthInGanZhi(),
    dayGZ,
    timeGZ: l.getTimeInGanZhi(),
    animal: l.getYearShengXiao(),
    yi: l.getDayYi(),
    ji: l.getDayJi(),
    chong: l.getDayChongDesc(),
    sha: l.getDaySha(),
    pengZuGan: l.getPengZuGan(),
    pengZuZhi: l.getPengZuZhi(),
    jiShen: l.getDayJiShen(),
    xiongSha: l.getDayXiongSha(),
    fuPos: l.getDayPositionFuDesc(),
    caiPos: l.getDayPositionCaiDesc(),
    xiPos: l.getDayPositionXiDesc(),
    fuGua: l.getDayPositionFu(),
    caiGua: l.getDayPositionCai(),
    xiGua: l.getDayPositionXi(),
    tianShen,
    tianShenLuck: l.getDayTianShenLuck(),
    naYin: l.getDayNaYin(),
    jieQi: l.getJieQi(),
    isHuangDao: HUANGDAO.includes(tianShen),
  }
}

function lunarDayCN(d: number): string {
  const CN = ['〇', '一', '二', '三', '四', '五', '六', '七', '八', '九']
  if (d < 10) return '初' + CN[d]
  if (d === 10) return '初十'
  if (d < 20) return '十' + CN[d - 10]
  if (d === 20) return '二十'
  if (d < 30) return '廿' + CN[d - 20]
  return '三十'
}

export interface JieqiMoment {
  name: string
  time: Date
  degree: number
  info: SolarTermInfo | undefined
}

const jqCache = new Map<number, JieqiMoment[]>()

export function getYearJieqi(year: number): JieqiMoment[] {
  const cached = jqCache.get(year)
  if (cached) return cached
  const table = Solar.fromYmd(year, 1, 1).getLunar().getJieQiTable()
  const list: JieqiMoment[] = []
  for (const [name, solar] of Object.entries(table)) {
    const info = termByName(name)
    if (!info) continue
    list.push({
      name,
      time: new Date(solar.getYear(), solar.getMonth() - 1, solar.getDay(), solar.getHour(), solar.getMinute(), solar.getSecond()),
      degree: info.degree,
      info,
    })
  }
  list.sort((a, b) => a.time.getTime() - b.time.getTime())
  jqCache.set(year, list)
  return list
}

export interface JieqiState {
  current: JieqiMoment
  next: JieqiMoment
  daysLeft: number
}

export function getJieqiState(date: Date): JieqiState {
  const y = date.getFullYear()
  const list = [...getYearJieqi(y - 1), ...getYearJieqi(y), ...getYearJieqi(y + 1)]
    .sort((a, b) => a.time.getTime() - b.time.getTime())
  const t = date.getTime()
  let cur = list[0]
  for (const item of list) {
    if (item.time.getTime() <= t) cur = item
    else break
  }
  const idx = list.indexOf(cur)
  const next = list[idx + 1]
  return {
    current: cur,
    next,
    daysLeft: Math.max(0, Math.round((next.time.getTime() - date.getTime()) / 86400000)),
  }
}

export type HourLevel = 'good' | 'neutral' | 'bad'

export interface HourInfo {
  zhi: string
  range: string
  ganZhi: string
  good: boolean
  /** 时辰吉凶三档，用于卡片下方色点 */
  level: HourLevel
  yi: string[]
  ji: string[]
}

const HOUR_START = [23, 1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21]
const HOUR_ZHI = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥']

export function getHours(date: Date): HourInfo[] {
  return HOUR_ZHI.map((zhi, i) => {
    const start = HOUR_START[i]
    const end = (start + 2) % 24
    const solar = Solar.fromYmdHms(date.getFullYear(), date.getMonth() + 1, date.getDate(), start === 23 ? 23 : start, 0, 0)
    const hl = solar.getLunar()
    const yi = hl.getTimeYi()
    const ji = hl.getTimeJi()
    const gap = yi.length - ji.length
    const level: HourLevel = yi.length === 0 || gap <= -4 ? 'bad' : gap >= 4 ? 'good' : 'neutral'
    return {
      zhi,
      range: `${start}-${end}`,
      ganZhi: hl.getTimeInGanZhi(),
      good: yi.length > 0 && ji.length <= 2,
      level,
      yi,
      ji,
    }
  })
}

export interface AuspiciousDay {
  date: Date
  yi: string[]
  ji: string[]
  score: number
  tianShen: string
  /** 是否黄道日，用于卡片吉凶文案与配色 */
  isHuangDao: boolean
  dayGZ: string
  monthGZ: string
  solarM: number
  solarD: number
  week: string
}

const EVENT_KEYWORDS: Record<string, string[]> = {
  嫁娶: ['嫁娶', '结婚', '纳采', '订盟'],
  开市: ['开市', '交易', '立券', '挂牌'],
  动土: ['动土', '破土', '起基', '安门'],
  出行: ['出行', '旅游', '赴任'],
  搬移: ['搬移', '入宅', '移徙', '安床'],
  祭祀: ['祭祀', '祈福', '斋醮'],
  求子: ['求子', '求嗣', '祈福'],
}

export function findAuspiciousDays(
  start: Date,
  days: number,
  event: string,
  limit = 12,
): AuspiciousDay[] {
  const keywords = EVENT_KEYWORDS[event] ?? [event]
  const results: AuspiciousDay[] = []
  for (let i = 0; i < days; i++) {
    const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i)
    const a = getDayAlmanac(d)
    const hit = keywords.filter((k) => a.yi.some((y) => y.includes(k))).length
    const conflict = keywords.filter((k) => a.ji.some((y) => y.includes(k))).length
    if (hit === 0 || conflict > 0) continue
    const score = Math.min(100, 60 + hit * 10 + (a.isHuangDao ? 15 : 0) - conflict * 20)
    results.push({
      date: d,
      yi: a.yi,
      ji: a.ji,
      score,
      tianShen: a.tianShen,
      isHuangDao: a.isHuangDao,
      dayGZ: a.dayGZ,
      monthGZ: a.monthGZ,
      solarM: a.solarM,
      solarD: a.solarD,
      week: a.week,
    })
  }
  return results.sort((a, b) => b.score - a.score).slice(0, limit)
}

export interface BaziResult {
  year: string
  month: string
  day: string
  time: string
  yearNaYin: string
  monthNaYin: string
  dayNaYin: string
  timeNaYin: string
  yearWuXing: string
  monthWuXing: string
  dayWuXing: string
  timeWuXing: string
  shiShenGan: string[]
  animal: string
  dayMaster: string
}

export function getBazi(date: Date): BaziResult {
  const s = Solar.fromYmdHms(
    date.getFullYear(), date.getMonth() + 1, date.getDate(),
    date.getHours(), date.getMinutes(), 0,
  )
  const l = s.getLunar()
  const ec = l.getEightChar()
  return {
    year: ec.getYear(),
    month: ec.getMonth(),
    day: ec.getDay(),
    time: ec.getTime(),
    yearNaYin: ec.getYearNaYin(),
    monthNaYin: ec.getMonthNaYin(),
    dayNaYin: ec.getDayNaYin(),
    timeNaYin: ec.getTimeNaYin(),
    yearWuXing: ec.getYearWuXing(),
    monthWuXing: ec.getMonthWuXing(),
    dayWuXing: ec.getDayWuXing(),
    timeWuXing: ec.getTimeWuXing(),
    shiShenGan: [ec.getYearShiShenGan(), ec.getMonthShiShenGan(), ec.getDayShiShenGan(), ec.getTimeShiShenGan()],
    animal: l.getYearShengXiao(),
    dayMaster: ec.getDay()[0],
  }
}

export const GAN_INDEX = (gz: string) => GAN.indexOf(gz[0])
