declare module 'lunar-javascript' {
  export interface Solar {
    getYear(): number
    getMonth(): number
    getDay(): number
    getHour(): number
    getMinute(): number
    getSecond(): number
    getJulianDay(): number
    getLunar(): Lunar
    next(n: number): Solar
    toString(): string
    toYmd(): string
    toYmdHms(): string
  }

  export interface EightChar {
    getYear(): string
    getMonth(): string
    getDay(): string
    getTime(): string
    getYearNaYin(): string
    getMonthNaYin(): string
    getDayNaYin(): string
    getTimeNaYin(): string
    getYearWuXing(): string
    getMonthWuXing(): string
    getDayWuXing(): string
    getTimeWuXing(): string
    getYearShiShenGan(): string
    getMonthShiShenGan(): string
    getDayShiShenGan(): string
    getTimeShiShenGan(): string
    getYearShiShenZhi(): string[]
    getMonthShiShenZhi(): string[]
    getDayShiShenZhi(): string[]
    getTimeShiShenZhi(): string[]
  }

  export interface Lunar {
    getYear(): number
    getMonth(): number
    getDay(): number
    /** 农历月份中文名，如「十」「闰四」 */
    getMonthInChinese(): string
    getYearInGanZhi(): string
    getMonthInGanZhi(): string
    getDayInGanZhi(): string
    getTimeInGanZhi(): string
    getYearShengXiao(): string
    getMonthShengXiao(): string
    getDayShengXiao(): string
    getTimeShengXiao(): string
    getDayYi(): string[]
    getDayJi(): string[]
    getTimeYi(): string[]
    getTimeJi(): string[]
    getDayJiShen(): string[]
    getDayXiongSha(): string[]
    getPengZuGan(): string
    getPengZuZhi(): string
    getChong(): string
    getChongDesc(): string
    getSha(): string
    getDayChong(): string
    getDaySha(): string
    getDayChongDesc(): string
    getDayPositionXi(): string
    getDayPositionXiDesc(): string
    getDayPositionCai(): string
    getDayPositionCaiDesc(): string
    getDayPositionFu(): string
    getDayPositionFuDesc(): string
    getDayPositionYangGui(): string
    getDayPositionYangGuiDesc(): string
    getDayPositionYinGui(): string
    getDayPositionYinGuiDesc(): string
    getDayTianShen(): string
    getDayTianShenType(): string
    getDayTianShenLuck(): string
    getYearNaYin(): string
    getMonthNaYin(): string
    getDayNaYin(): string
    getTimeNaYin(): string
    getJieQi(): string
    getJie(): string
    getShuJiu(): string
    getFu(): string
    getJieQiTable(): Record<string, Solar>
    getJieQiList(): Solar[]
    getNextJieQi(): Solar | null
    getPrevJieQi(): Solar | null
    getEightChar(): EightChar
    toFullString(): string
    toString(): string
  }

  export const Solar: {
    fromYmd(y: number, m: number, d: number): Solar
    fromYmdHms(y: number, m: number, d: number, h: number, minute: number, s: number): Solar
    fromDate(date: Date): Solar
  }
  export const Lunar: {
    fromYmd(y: number, m: number, d: number): Lunar
  }
}
