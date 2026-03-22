import { DayUnit } from "../base/DayUnit";
import { RabByungMonth } from "./RabByungMonth";
import { SolarDay } from "../solar/SolarDay";
import { I18n } from "../base/I18n";

export class RabByungDay extends DayUnit {
    static NAMES: string[] = ['初一', '初二', '初三', '初四', '初五', '初六', '初七', '初八', '初九', '初十', '十一', '十二', '十三', '十四', '十五', '十六', '十七', '十八', '十九', '二十', '廿一', '廿二', '廿三', '廿四', '廿五', '廿六', '廿七', '廿八', '廿九', '三十'];
    protected leap: boolean;

    protected constructor(year: number | string, month: number | string, day: number | string) {
        const y: number = RabByungDay.numeric(year, 'rab-byung year');
        const m: number = RabByungDay.numeric(month, 'rab-byung month');
        const d: number = RabByungDay.numeric(day, 'rab-byung day');
        RabByungDay.validate(y, m, d);
        super(y, m, Math.abs(d));
        this.leap = d < 0;
    }

    static validate(year: number, month: number, day: number): void {
        if (day == 0 || day < -30 || day > 30) {
            throw new Error(`illegal day ${day} in ${month}`);
        }

        const m: RabByungMonth = RabByungMonth.fromYm(year, month);
        const leap: boolean = day < 0;
        const d: number = Math.abs(day);
        if (leap && !m.getLeapDays().includes(d)) {
            throw new Error(`illegal leap day ${d} in ${m}`);
        }

        if (!leap && m.getMissDays().includes(d)) {
            throw new Error(`illegal day ${d} in ${m}`);
        }
    }

    static fromYmd(year: number | string, month: number | string, day: number | string): RabByungDay {
        return new RabByungDay(year, month, day);
    }

    static fromSolarDay(solarDay: SolarDay): RabByungDay {
        let days: number = solarDay.subtract(SolarDay.fromYmd(1951, 1, 8));
        let m: RabByungMonth = RabByungMonth.fromYm(1950, 12);
        let count: number = m.getDayCount();
        while (days >= count) {
            days -= count;
            m = m.next(1);
            count = m.getDayCount();
        }

        let day: number = days + 1;
        const specialDays: number[] = m.getSpecialDays();
        for (let i: number = 0, j: number = specialDays.length; i < j; i++) {
            const d: number = specialDays[i];
            if (d < 0) {
                if (day >= -d) {
                    day++;
                }
            } else if (d > 0) {
                if (day == d + 1) {
                    day = -d;
                    break;
                } else if (day > d + 1) {
                    day--;
                }
            }
        }

        return new RabByungDay(m.getYear(), m.getMonthWithLeap(), day);
    }

    getRabByungMonth(): RabByungMonth {
        return RabByungMonth.fromYm(this.year, this.month);
    }

    isLeap(): boolean {
        return this.leap;
    }

    getDayWithLeap(): number {
        return this.leap ? -this.day : this.day;
    }

    getName(): string {
        return I18n.getMessage((this.leap ? '闰' : '') + RabByungDay.NAMES[this.day - 1]);
    }

    toString(): string {
        return I18n.getMessage(this.getRabByungMonth().toString() + this.getName());
    }

    next(n: number): RabByungDay {
        return this.getSolarDay().next(n).getRabByungDay();
    }

    subtract(target: RabByungDay): number {
        return this.getSolarDay().subtract(target.getSolarDay());
    }

    getSolarDay(): SolarDay {
        let m: RabByungMonth = RabByungMonth.fromYm(1950, 12);
        const cm: RabByungMonth = this.getRabByungMonth();
        let n: number = 0;
        while (!m.equals(cm)) {
            n += m.getDayCount();
            m = m.next(1);
        }

        let t: number = this.day;
        const specialDays: number[] = m.getSpecialDays();
        for (let i: number = 0, j: number = specialDays.length; i < j; i++) {
            const d: number = specialDays[i];
            if (d < 0) {
                if (t > -d) {
                    t--;
                }
            } else if (d > 0) {
                if (t > d) {
                    t++;
                }
            }
        }

        if (this.leap) {
            t++;
        }

        return SolarDay.fromYmd(1951, 1, 7).next(n + t);
    }
}
