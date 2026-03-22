import { LunarDay } from "./LunarDay";
import { LunarMonth } from "./LunarMonth";
import { SolarWeek } from "../solar/SolarWeek";
import { WeekUnit } from "../base/WeekUnit";
import { I18n } from "../base/I18n";

export class LunarWeek extends WeekUnit {
    static NAMES: string[] = ['第一周', '第二周', '第三周', '第四周', '第五周', '第六周'];

    protected constructor(year: number | string, month: number | string, index: number | string, start: number | string) {
        const y: number = SolarWeek.numeric(year, 'lunar year');
        const m: number = SolarWeek.numeric(month, 'lunar month');
        const i: number = SolarWeek.numeric(index, 'lunar week index');
        const s: number = SolarWeek.numeric(start, 'week index');
        LunarWeek.validate(y, m, i, s);
        super(y, m, i, s);
    }

    static validate(year: number, month: number, index: number, start: number): void {
        WeekUnit.validate(year, month, index, start);
        const m: LunarMonth = LunarMonth.fromYm(year, month);
        if (index >= m.getWeekCount(start)) {
            throw new Error(`illegal lunar week index: ${index} in month: ${m}`);
        }
    }

    static fromYm(year: number | string, month: number | string, index: number | string, start: number | string): LunarWeek {
        return new LunarWeek(year, month, index, start);
    }

    getLunarMonth(): LunarMonth {
        return LunarMonth.fromYm(this.getYear(), this.getMonth());
    }

    getName(): string {
        return I18n.getMessage(LunarWeek.NAMES[this.getIndex()]);
    }

    toString(): string {
        return I18n.getMessage(this.getLunarMonth().toString() + this.getName());
    }

    next(n: number): LunarWeek {
        const startIndex: number = this.getStart();
        let d: number = this.getIndex() + n;
        let m: LunarMonth = this.getLunarMonth();
        if (n > 0) {
            let weekCount: number = m.getWeekCount(startIndex);
            while (d >= weekCount) {
                d -= weekCount;
                m = m.next(1);
                if (m.getFirstDay().getWeek().getIndex() !== startIndex) {
                    d += 1;
                }
                weekCount = m.getWeekCount(startIndex);
            }
        } else {
            while (d < 0) {
                if (m.getFirstDay().getWeek().getIndex() !== startIndex) {
                    d -= 1;
                }
                m = m.next(-1);
                d += m.getWeekCount(startIndex);
            }
        }

        return LunarWeek.fromYm(m.getYear(), m.getMonthWithLeap(), d, startIndex);
    }

    getFirstDay(): LunarDay {
        const firstDay: LunarDay = LunarDay.fromYmd(this.getYear(), this.getMonth(), 1);
        return firstDay.next(this.getIndex() * 7 - this.indexOf(firstDay.getWeek().getIndex() - this.getStart(), 7));
    }

    getDays(): LunarDay[] {
        const l: LunarDay[] = [];
        const d: LunarDay = this.getFirstDay();
        l.push(d);
        for (let i: number = 1; i < 7; i++) {
            l.push(d.next(i));
        }

        return l;
    }

    equals(o: LunarWeek): boolean {
        return o && o.getFirstDay().equals(this.getFirstDay());
    }
}
