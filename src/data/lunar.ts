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
    // 闰月时 getMonth() 为负数，必须走 getMonthInChinese（返回「闰四」），否则会被误判成正月的月份
    lunarMonth: `${l.getMonthInChinese()}月`,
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

export interface XiuInfo {
  /** 宿名，单字，如「角」 */
  name: string
  /** 七曜，如「木」 */
  zheng: string
  /** 禽兽，如「蛟」 */
  animal: string
  /** 方位 */
  gong: '东' | '西' | '南' | '北'
  /** 四象 */
  shou: '青龙' | '白虎' | '朱雀' | '玄武'
  /** 吉凶 */
  luck: '吉' | '凶'
  /** 七言八句宿歌，以「，」分隔 */
  song: string
}

/** 某日值日星宿：宿名、七曜禽名、四象归属、吉凶与宿歌 */
export function getXiuInfo(date: Date): XiuInfo {
  const l = getLunar(date)
  return {
    name: l.getXiu(),
    zheng: l.getZheng(),
    animal: l.getAnimal(),
    gong: l.getGong(),
    shou: l.getShou(),
    luck: l.getXiuLuck(),
    song: l.getXiuSong(),
  }
}

let allXiuCache: readonly XiuInfo[] | null = null

/**
 * 二十八宿全表：连续取 60 天按宿名去重，再旋转到「角」开头，
 * 得到周天顺序（角亢氐房心尾箕斗牛女虚危室壁奎娄胃昴毕觜参井鬼柳星张翼轸）。
 * 返回只读数组：缓存是模块级共享的，调用方不应改写。
 */
export function getAllXiu(): readonly XiuInfo[] {
  if (allXiuCache) return allXiuCache
  const uniq = new Map<string, XiuInfo>()
  const start = new Date(2020, 0, 1)
  for (let i = 0; i < 60 && uniq.size < 28; i++) {
    const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i)
    const info = getXiuInfo(d)
    if (!uniq.has(info.name)) uniq.set(info.name, info)
  }
  const list = [...uniq.values()]
  const at = list.findIndex((x) => x.name === '角')
  allXiuCache = at > 0 ? [...list.slice(at), ...list.slice(0, at)] : list
  return allXiuCache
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

const jqRangeCache = new Map<number, JieqiMoment[]>()

/** 前后三年交节时刻合并去重后的时间轴：同一节气在相邻年份的历表里会重复出现 */
export function getJieqiRange(year: number): JieqiMoment[] {
  const cached = jqRangeCache.get(year)
  if (cached) return cached
  const uniq = new Map<string, JieqiMoment>()
  for (const m of [...getYearJieqi(year - 1), ...getYearJieqi(year), ...getYearJieqi(year + 1)]) {
    uniq.set(`${m.name}@${m.time.getTime()}`, m)
  }
  const list = [...uniq.values()].sort((a, b) => a.time.getTime() - b.time.getTime())
  jqRangeCache.set(year, list)
  return list
}

const MS_DAY = 86400000
const atMidnight = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate())
const dayDiff = (a: Date, b: Date) => Math.round((atMidnight(a).getTime() - atMidnight(b).getTime()) / MS_DAY)
const fmtMonthDay = (d: Date) => `${d.getMonth() + 1}.${String(d.getDate()).padStart(2, '0')}`

export interface JieqiState {
  current: JieqiMoment
  next: JieqiMoment
  daysLeft: number
}

export function getJieqiState(date: Date): JieqiState {
  const list = getJieqiRange(date.getFullYear())
  const t = date.getTime()
  let cur = list[0]
  for (const item of list) {
    if (item.time.getTime() <= t) cur = item
    else break
  }
  const next = list[list.indexOf(cur) + 1]
  return {
    current: cur,
    next,
    daysLeft: Math.max(0, Math.round((next.time.getTime() - date.getTime()) / MS_DAY)),
  }
}

export interface TermSpan {
  /** 本节气离查看日期最近的一次交节时刻 */
  start: JieqiMoment
  /** 下一节气 */
  next: JieqiMoment
  /** 本节气总长（天） */
  spanDays: number
  /** 查看日期是否落在本节气内 */
  inTerm: boolean
  /** 距下一节气的天数，按查看日期算（不是节气长度） */
  daysLeft: number
  /** 当前所处之候（0–2），不在本节气内为 -1 */
  activeHou: number
  /** 三候各自的日期区间，右端为该候最后一天，区间之间不重叠 */
  houRanges: [string, string, string]
}

/**
 * 某个节气的时段信息：交节时刻、下一节气、三候区间与倒计时。
 * 同一节气在三年时间轴上有三份，取离查看日期最近的一次，
 * 这样跨年（如元旦看冬至）也能落到正确的年份上。
 */
export function getTermSpan(date: Date, index: number): TermSpan | null {
  const list = getJieqiRange(date.getFullYear())
  const hits = list.filter((m) => m.info?.index === index)
  if (!hits.length) return null
  const start = hits.reduce((best, m) =>
    Math.abs(m.time.getTime() - date.getTime()) < Math.abs(best.time.getTime() - date.getTime()) ? m : best,
  )
  const next = list.find((m) => m.time.getTime() > start.time.getTime())
  if (!next) return null

  const span = next.time.getTime() - start.time.getTime()
  const elapsed = date.getTime() - start.time.getTime()
  const inTerm = elapsed >= 0 && elapsed < span
  const startDay = atMidnight(start.time)
  const dayOffset = dayDiff(date, start.time)
  // 三候按交节日到末日整天三分，区间的日与高亮都走这一套口径，避免边界日重复
  const totalDays = Math.max(1, dayDiff(next.time, start.time) + 1)
  const houRanges = [0, 1, 2].map((i) => {
    const from = Math.ceil((i * totalDays) / 3)
    const to = Math.ceil(((i + 1) * totalDays) / 3) - 1
    return `${fmtMonthDay(new Date(startDay.getFullYear(), startDay.getMonth(), startDay.getDate() + from))}–${fmtMonthDay(
      new Date(startDay.getFullYear(), startDay.getMonth(), startDay.getDate() + to),
    )}`
  }) as [string, string, string]

  return {
    start,
    next,
    spanDays: Math.round(span / MS_DAY),
    inTerm,
    daysLeft: Math.max(0, Math.round((next.time.getTime() - date.getTime()) / MS_DAY)),
    activeHou: inTerm ? Math.min(2, Math.floor((dayOffset * 3) / totalDays)) : -1,
    houRanges,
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
  /** 出生在本年立春之前：年柱与生肖仍属上一年（与公历年号不同） */
  beforeLiChun: boolean
  /** 本年立春日期，形如「2-4」 */
  liChunDate: string
}

const ZHI = '子丑寅卯辰巳午未申酉戌亥'
const SHENG_XIAO = '鼠牛虎兔龙蛇马羊猴鸡狗猪'

export function getBazi(date: Date): BaziResult {
  const s = Solar.fromYmdHms(
    date.getFullYear(), date.getMonth() + 1, date.getDate(),
    date.getHours(), date.getMinutes(), 0,
  )
  const l = s.getLunar()
  const ec = l.getEightChar()
  const yearGZ = ec.getYear()
  // 生肖跟随年柱地支（八字以立春换年），而非农历春节，避免「年柱为鼠、生肖为猪」的自相矛盾
  const animal = SHENG_XIAO[ZHI.indexOf(yearGZ[1])] ?? l.getYearShengXiao()
  // 本年立春：表内始终含出生公历年 2 月的立春，用于判断生肖是否跨年
  const liChun = l.getJieQiTable()['立春']
  const at = (y: number, m: number, d: number, h: number, mi: number, sec = 0) =>
    Date.UTC(y, m - 1, d, h, mi, sec)
  const beforeLiChun =
    !!liChun &&
    liChun.getYear() === date.getFullYear() &&
    at(date.getFullYear(), date.getMonth() + 1, date.getDate(), date.getHours(), date.getMinutes()) <
      at(liChun.getYear(), liChun.getMonth(), liChun.getDay(), liChun.getHour(), liChun.getMinute(), liChun.getSecond())
  return {
    year: yearGZ,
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
    animal,
    dayMaster: ec.getDay()[0],
    beforeLiChun,
    liChunDate: liChun ? `${liChun.getMonth()}-${liChun.getDay()}` : '',
  }
}

export const GAN_INDEX = (gz: string) => GAN.indexOf(gz[0])
