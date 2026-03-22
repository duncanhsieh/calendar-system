import { SolarMonth } from "./SolarMonth";
import { SolarYear } from "./SolarYear";
import { YearUnit } from "../base/YearUnit";
import { I18n } from "../base/I18n";

export class SolarSeason extends YearUnit {
    static NAMES: string[] = ['一季度', '二季度', '三季度', '四季度'];
    protected index: number;

    protected constructor(year: number | string, index: number | string) {
        const y: number = SolarSeason.numeric(year, 'solar year');
        const i: number = SolarSeason.numeric(index, 'solar season index');
        SolarSeason.validate(y, i);
        super(y);
        this.index = i;
    }

    static validate(year: number, index: number): void {
        if (index < 0 || index > 3) {
            throw new Error(`illegal solar season index: ${index}`);
        }

        SolarYear.validate(year);
    }

    static fromIndex(year: number | string, index: number | string): SolarSeason {
        return new SolarSeason(year, index);
    }

    getSolarYear(): SolarYear {
        return SolarYear.fromYear(this.getYear());
    }

    getIndex(): number {
        return this.index;
    }

    getName(): string {
        return I18n.getMessage(SolarSeason.NAMES[this.index]);
    }

    toString(): string {
        return I18n.getMessage(this.getSolarYear().toString() + this.getName());
    }

    next(n: number): SolarSeason {
        const i: number = this.index + n;
        return SolarSeason.fromIndex(~~((this.getYear() * 4 + i) / 4), this.indexOf(i, 4));
    }

    getMonths(): SolarMonth[] {
        const l: SolarMonth[] = [];
        const y: number = this.getYear();
        for (let i: number = 1; i < 4; i++) {
            l.push(SolarMonth.fromYm(y, this.index * 3 + i));
        }

        return l;
    }
}
