import { MonthUnit } from "../base/MonthUnit";
import { SolarDay } from "./SolarDay";
import { SolarSeason } from "./SolarSeason";
import { SolarWeek } from "./SolarWeek";
import { SolarYear } from "./SolarYear";
import { I18n } from "../base/I18n";

export class SolarMonth extends MonthUnit {
    static NAMES: string[] = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];
    static DAYS: number[] = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

    protected constructor(year: number | string, month: number | string) {
        const y: number = SolarYear.numeric(year, 'solar year');
        const m: number = SolarMonth.numeric(month, 'solar month');
        SolarMonth.validate(y, m);
        super(y, m);
    }

    static validate(year: number, month: number): void {
        if (month < 1 || month > 12) {
            throw new Error(`illegal solar month: ${month}`);
        }

        SolarYear.validate(year);
    }

    static fromYm(year: number | string, month: number | string): SolarMonth {
        return new SolarMonth(year, month);
    }

    getSolarYear(): SolarYear {
        return SolarYear.fromYear(this.getYear());
    }

    getDayCount(): number {
        const m: number = this.getMonth();
        if (1582 === this.getYear() && 10 === m) {
            return 21;
        }

        let d: number = SolarMonth.DAYS[this.getIndexInYear()];
        if (2 === m && this.getSolarYear().isLeap()) {
            d++;
        }

        return d;
    }

    getIndexInYear(): number {
        return this.getMonth() - 1;
    }

    getSeason(): SolarSeason {
        return SolarSeason.fromIndex(this.getYear(), ~~(this.getIndexInYear() / 3));
    }

    getWeekCount(start: number): number {
        return Math.ceil((this.indexOf(SolarDay.fromYmd(this.getYear(), this.getMonth(), 1).getWeek().getIndex() - start, 7) + this.getDayCount()) / 7);
    }

    getName(): string {
        return I18n.getMessage(SolarMonth.NAMES[this.getIndexInYear()]);
    }

    toString(): string {
        return I18n.getMessage(this.getSolarYear().toString() + this.getName());
    }

    next(n: number): SolarMonth {
        const i: number = this.getMonth() - 1 + n;
        return SolarMonth.fromYm(~~((this.getYear() * 12 + i) / 12), this.indexOf(i, 12) + 1);
    }

    getWeeks(start: number): SolarWeek[] {
        const l: SolarWeek[] = [];
        const y: number = this.getYear();
        const m: number = this.getMonth();
        for (let i: number = 0, j: number = this.getWeekCount(start); i < j; i++) {
            l.push(SolarWeek.fromYm(y, m, i, start));
        }

        return l;
    }

    getDays(): SolarDay[] {
        const l: SolarDay[] = [];
        const y: number = this.getYear();
        const m: number = this.getMonth();
        for (let i: number = 1, j: number = this.getDayCount(); i <= j; i++) {
            l.push(SolarDay.fromYmd(y, m, i));
        }

        return l;
    }

    getFirstDay(): SolarDay {
        return SolarDay.fromYmd(this.getYear(), this.getMonth(), 1);
    }
}
