import { RabByungYear } from "../rabByung/RabByungYear";
import { SolarHalfYear } from "./SolarHalfYear";
import { SolarMonth } from "./SolarMonth";
import { SolarSeason } from "./SolarSeason";
import { YearUnit } from "../base/YearUnit";
import { I18n } from "../base/I18n";
import { ChineseNumber } from "../base/ChineseNumber";

export class SolarYear extends YearUnit {
    protected constructor(year: number | string) {
        const y: number = SolarYear.numeric(year, 'solar year');
        SolarYear.validate(y);
        super(y);
    }

    static validate(year: number): void {
        if (year < 1 || year > 9999) {
            throw new Error(`illegal solar year: ${year}`);
        }
    }

    static fromYear(year: number | string): SolarYear {
        return new SolarYear(year);
    }

    getDayCount(): number {
        if (1582 === this.getYear()) {
            return 355;
        }

        return this.isLeap() ? 366 : 365;
    }

    isLeap(): boolean {
        const y: number = this.getYear();
        if (y < 1600) {
            return y % 4 === 0;
        }

        return (y % 4 === 0 && y % 100 !== 0) || (y % 400 === 0);
    }

    getName(): string {
        return I18n.getMessage(`${this.getYear()}年`)
    }

    getROCYear(): string {
        const y: number = this.getYear();
        if (y >= 1912) {
            return I18n.getMessage(`民國${ChineseNumber.toChinese(y - 1911)}年`);
        } else {
            return I18n.getMessage(`民國前${ChineseNumber.toChinese(1912 - y)}年`);
        }
    }

    next(n: number): SolarYear {
        return SolarYear.fromYear(this.getYear() + n);
    }

    getMonths(): SolarMonth[] {
        const l: SolarMonth[] = [];
        const y: number = this.getYear();
        for (let i: number = 1; i < 13; i++) {
            l.push(SolarMonth.fromYm(y, i));
        }

        return l;
    }

    getSeasons(): SolarSeason[] {
        const l: SolarSeason[] = [];
        const y: number = this.getYear();
        for (let i: number = 0; i < 4; i++) {
            l.push(SolarSeason.fromIndex(y, i));
        }

        return l;
    }

    getHalfYears(): SolarHalfYear[] {
        const l: SolarHalfYear[] = [];
        const y: number = this.getYear();
        for (let i: number = 0; i < 2; i++) {
            l.push(SolarHalfYear.fromIndex(y, i));
        }

        return l;
    }

    getRabByungYear(): RabByungYear {
        return RabByungYear.fromYear(this.getYear());
    }
}
