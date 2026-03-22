import { SolarMonth } from "./SolarMonth";
import { SolarSeason } from "./SolarSeason";
import { SolarYear } from "./SolarYear";
import { YearUnit } from "../base/YearUnit";
import { I18n } from "../base/I18n";

export class SolarHalfYear extends YearUnit {
    static NAMES: string[] = ['上半年', '下半年'];
    protected index: number;

    protected constructor(year: number | string, index: number | string) {
        const y: number = SolarHalfYear.numeric(year, 'solar year');
        const i: number = SolarHalfYear.numeric(index, 'solar half year index');
        SolarHalfYear.validate(y, i);
        super(y);
        this.index = i;
    }

    static validate(year: number, index: number): void {
        if (index < 0 || index > 1) {
            throw new Error(`illegal solar half year index: ${index}`);
        }

        SolarYear.validate(year);
    }

    static fromIndex(year: number | string, index: number | string): SolarHalfYear {
        return new SolarHalfYear(year, index);
    }

    getSolarYear(): SolarYear {
        return SolarYear.fromYear(this.getYear());
    }

    getIndex(): number {
        return this.index;
    }

    getName(): string {
        return I18n.getMessage(SolarHalfYear.NAMES[this.index]);
    }

    toString(): string {
        return I18n.getMessage(this.getSolarYear().toString() + this.getName());
    }

    next(n: number): SolarHalfYear {
        const i: number = this.index + n;
        return SolarHalfYear.fromIndex(~~((this.getYear() * 2 + i) / 2), this.indexOf(i, 2));
    }

    getMonths(): SolarMonth[] {
        const l: SolarMonth[] = [];
        const y: number = this.getYear();
        for (let i: number = 1; i < 7; i++) {
            l.push(SolarMonth.fromYm(y, this.index * 6 + i));
        }

        return l;
    }

    getSeasons(): SolarSeason[] {
        const l: SolarSeason[] = [];
        const y: number = this.getYear();
        for (let i: number = 0; i < 2; i++) {
            l.push(SolarSeason.fromIndex(y, this.index * 2 + i));
        }

        return l;
    }
}
