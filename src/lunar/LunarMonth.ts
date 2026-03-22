import { Direction } from "../culture/Direction";
import { FetusMonth } from "../culture/FetusMonth";
import { JulianDay } from "../solar/JulianDay";
import { LunarDay } from "./LunarDay";
import { LunarSeason } from "./LunarSeason";
import { LunarWeek } from "./LunarWeek";
import { LunarYear } from "./LunarYear";
import { MinorRen } from "../culture/MinorRen";
import { MonthUnit } from "../base/MonthUnit";
import { NineStar } from "../culture/NineStar";
import { ShouXingUtil } from "../base/ShouXingUtil";
import { SixtyCycle } from "../sixtyCycle/SixtyCycle";
import { SolarTerm } from "../solar/SolarTerm";
import { I18n } from "../base/I18n";

export class LunarMonth extends MonthUnit {
    static NAMES: string[] = ['正月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'];
    protected leap: boolean;

    constructor(year: number | string, month: number | string) {
        const y: number = LunarMonth.numeric(year, 'lunar year');
        const m: number = LunarMonth.numeric(month, 'lunar month');
        LunarMonth.validate(y, m);
        super(y, Math.abs(m));
        this.leap = m < 0;
    }

    static validate(year: number, month: number): void {
        if (month == 0 || month > 12 || month < -12) {
            throw new Error(`illegal lunar month: ${month}`);
        }

        if (month < 0 && -month != LunarYear.fromYear(year).getLeapMonth()) {
            throw new Error(`illegal leap month ${-month} in lunar year ${year}`);
        }
    }

    static fromYm(year: number | string, month: number | string): LunarMonth {
        return new LunarMonth(year, month);
    }

    protected getNewMoon(): number {
        const y: number = this.getYear();
        const dongZhiJd: number = SolarTerm.fromIndex(y, 0).getCursoryJulianDay();
        let w: number = ShouXingUtil.calcShuo(dongZhiJd);
        if (w > dongZhiJd) {
            w -= 29.53;
        }

        let offset: number = 2;
        if (y > 8 && y < 24) {
            offset = 1;
        } else if (LunarYear.fromYear(y - 1).getLeapMonth() > 10 && y != 239 && y != 240) {
            offset = 3;
        }

        return w + 29.5306 * (offset + this.getIndexInYear());
    }

    getLunarYear(): LunarYear {
        return LunarYear.fromYear(this.getYear());
    }

    getMonthWithLeap(): number {
        const m: number = this.getMonth();
        return this.leap ? -m : m;
    }

    getDayCount(): number {
        const w: number = this.getNewMoon();
        return ~~(ShouXingUtil.calcShuo(w + 29.5306) - ShouXingUtil.calcShuo(w));
    }

    getIndexInYear(): number {
        const m: number = this.getMonth();
        let index: number = m - 1;
        if (this.leap) {
            index += 1;
        } else {
            const leapMonth: number = this.getLunarYear().getLeapMonth();
            if (leapMonth > 0 && m > leapMonth) {
                index += 1;
            }
        }

        return index;
    }

    getSeason(): LunarSeason {
        return LunarSeason.fromIndex(this.getMonth() - 1);
    }

    getFirstJulianDay(): JulianDay {
        return JulianDay.fromJulianDay(JulianDay.J2000 + ShouXingUtil.calcShuo(this.getNewMoon()));
    }

    isLeap(): boolean {
        return this.leap;
    }

    getWeekCount(start: number): number {
        return Math.ceil((this.indexOf(this.getFirstJulianDay().getWeek().getIndex() - start, 7) + this.getDayCount()) / 7);
    }

    getName(): string {
        return I18n.getMessage((this.leap ? '闰' : '') + LunarMonth.NAMES[this.getMonth() - 1]);
    }

    toString(): string {
        return I18n.getMessage(this.getLunarYear().toString() + this.getName());
    }

    next(n: number): LunarMonth {
        if (n === 0) {
            return LunarMonth.fromYm(this.getYear(), this.getMonthWithLeap());
        }

        let m: number = this.getIndexInYear() + 1 + n;
        let y: LunarYear = this.getLunarYear();
        if (n > 0) {
            let monthCount: number = y.getMonthCount();
            while (m > monthCount) {
                m -= monthCount;
                y = y.next(1);
                monthCount = y.getMonthCount();
            }
        } else {
            while (m <= 0) {
                y = y.next(-1);
                m += y.getMonthCount();
            }
        }

        let leap: boolean = false;
        const leapMonth: number = y.getLeapMonth();
        if (leapMonth > 0) {
            if (m === leapMonth + 1) {
                leap = true;
            }
            if (m > leapMonth) {
                m--;
            }
        }

        return LunarMonth.fromYm(y.getYear(), leap ? -m : m);
    }

    getDays(): LunarDay[] {
        const y: number = this.getYear();
        const m: number = this.getMonthWithLeap();
        const l: LunarDay[] = [];
        for (let i: number = 1, j: number = this.getDayCount(); i <= j; i++) {
            l.push(LunarDay.fromYmd(y, m, i));
        }

        return l;
    }

    getFirstDay(): LunarDay {
        return LunarDay.fromYmd(this.getYear(), this.getMonthWithLeap(), 1);
    }

    getWeeks(start: number): LunarWeek[] {
        const y: number = this.getYear();
        const m: number = this.getMonthWithLeap();
        const l: LunarWeek[] = [];
        for (let i: number = 0, j: number = this.getWeekCount(start); i < j; i++) {
            l.push(LunarWeek.fromYm(y, m, i, start));
        }

        return l;
    }

    getSixtyCycle(): SixtyCycle {
        return SixtyCycle.fromIndex(this.year * 12 + this.month - 47);
    }

    getNineStar(): NineStar {
        let index: number = this.getSixtyCycle().getEarthBranch().getIndex();
        if (index < 2) {
            index += 3;
        }

        return NineStar.fromIndex(27 - this.getLunarYear().getSixtyCycle().getEarthBranch().getIndex() % 3 * 3 - index);
    }

    getJupiterDirection(): Direction {
        const sixtyCycle: SixtyCycle = this.getSixtyCycle();
        const n: number = [7, -1, 1, 3][sixtyCycle.getEarthBranch().next(-2).getIndex() % 4];
        return n !== -1 ? Direction.fromIndex(n) : sixtyCycle.getHeavenStem().getDirection();
    }

    getFetus(): FetusMonth | null {
        return FetusMonth.fromLunarMonth(this);
    }

    getMinorRen(): MinorRen {
        return MinorRen.fromIndex((this.getMonth() - 1) % 6);
    }
}
