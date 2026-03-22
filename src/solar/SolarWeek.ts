import { SolarDay } from "./SolarDay";
import { SolarMonth } from "./SolarMonth";
import { WeekUnit } from "../base/WeekUnit";
import { I18n } from "../base/I18n";

export class SolarWeek extends WeekUnit {
    static NAMES: string[] = ['第一周', '第二周', '第三周', '第四周', '第五周', '第六周'];

    protected constructor(year: number | string, month: number | string, index: number | string, start: number | string) {
        const y: number = SolarWeek.numeric(year, 'solar year');
        const m: number = SolarWeek.numeric(month, 'solar month');
        const i: number = SolarWeek.numeric(index, 'solar week index');
        const s: number = SolarWeek.numeric(start, 'week index');
        SolarWeek.validate(y, m, i, s);
        super(y, m, i, s);
    }

    static validate(year: number, month: number, index: number, start: number): void {
        WeekUnit.validate(year, month, index, start);
        const m: SolarMonth = SolarMonth.fromYm(year, month);
        if (index >= m.getWeekCount(start)) {
            throw new Error(`illegal solar week index: ${index} in month: ${m}`);
        }
    }

    static fromYm(year: number | string, month: number | string, index: number | string, start: number | string): SolarWeek {
        return new SolarWeek(year, month, index, start);
    }

    getSolarMonth(): SolarMonth {
        return SolarMonth.fromYm(this.getYear(), this.getMonth());
    }

    getIndexInYear(): number {
        let i: number = 0;
        const firstDay: SolarDay = this.getFirstDay();
        let w: SolarWeek = SolarWeek.fromYm(this.getYear(), 1, 0, this.getStart());
        while (!w.getFirstDay().equals(firstDay)) {
            w = w.next(1);
            i++;
        }

        return i;
    }

    getName(): string {
        return I18n.getMessage(SolarWeek.NAMES[this.getIndex()]);
    }

    toString(): string {
        return I18n.getMessage(this.getSolarMonth().toString() + this.getName());
    }

    next(n: number): SolarWeek {
        const startIndex: number = this.getStart();
        let d: number = this.getIndex() + n;
        let m: SolarMonth = this.getSolarMonth();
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
        } else if (n < 0) {
            while (d < 0) {
                if (m.getFirstDay().getWeek().getIndex() !== startIndex) {
                    d -= 1;
                }
                m = m.next(-1);
                d += m.getWeekCount(startIndex);
            }
        }

        return SolarWeek.fromYm(m.getYear(), m.getMonth(), d, startIndex);
    }

    getFirstDay(): SolarDay {
        const firstDay: SolarDay = SolarDay.fromYmd(this.getYear(), this.getMonth(), 1);
        return firstDay.next(this.getIndex() * 7 - this.indexOf(firstDay.getWeek().getIndex() - this.getStart(), 7));
    }

    getDays(): SolarDay[] {
        const l: SolarDay[] = [];
        const d: SolarDay = this.getFirstDay();
        l.push(d);
        for (let i: number = 1; i < 7; i++) {
            l.push(d.next(i));
        }

        return l;
    }

    equals(o: SolarWeek): boolean {
        return o && o.getFirstDay().equals(this.getFirstDay());
    }
}
