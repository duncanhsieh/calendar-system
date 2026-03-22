import { AbstractTyme } from "../base/AbstractTyme";
import { RabByungElement } from "./RabByungElement";
import { RabByungMonth } from "./RabByungMonth";
import { SixtyCycle } from "../sixtyCycle/SixtyCycle";
import { SolarYear } from "../solar/SolarYear";
import { Zodiac } from "../culture/Zodiac";
import { I18n } from "../base/I18n";

export class RabByungYear extends AbstractTyme {
    protected rabByungIndex: number;
    protected elementIndex: number;
    protected zodiacIndex: number;

    protected constructor(rabByungIndex: number | string, elementIndex: number | string, zodiacIndex: number | string) {
        super();
        const index: number = RabByungYear.numeric(rabByungIndex, 'rab-byung index');
        if (index < 0 || index > 150) {
            throw new Error(`illegal rab-byung index: ${index}`);
        }

        const element: number = RabByungYear.numeric(elementIndex, 'element index');
        if (element < 0 || element >= RabByungElement.NAMES.length) {
            throw new Error(`illegal element index: ${element}`);
        }

        const zodiac: number = RabByungYear.numeric(zodiacIndex, 'zodiac index');
        if (zodiac < 0 || zodiac >= Zodiac.NAMES.length) {
            throw new Error(`illegal zodiac index: ${zodiac}`);
        }

        this.rabByungIndex = index;
        this.elementIndex = element;
        this.zodiacIndex = zodiac;
    }

    static validate(year: number) {
        if (year < 1027 || year > 9999) {
            throw new Error(`illegal rab-byung year: ${year}`);
        }
    }

    static fromYear(year: number | string): RabByungYear {
        const y: number = RabByungYear.numeric(year, 'rab-byung year');
        RabByungYear.validate(y);
        return RabByungYear.fromSixtyCycle(Math.floor((y - 1024) / 60), SixtyCycle.fromIndex(y - 4));
    }

    static fromSixtyCycle(rabByungIndex: number | string, sixtyCycle: SixtyCycle): RabByungYear {
        return new RabByungYear(rabByungIndex, sixtyCycle.getHeavenStem().getElement().getIndex(), sixtyCycle.getEarthBranch().getZodiac().getIndex());
    }

    static fromElementZodiac(rabByungIndex: number | string, element: RabByungElement, zodiac: Zodiac): RabByungYear {
        return new RabByungYear(rabByungIndex, element.getIndex(), zodiac.getIndex());
    }

    getRabByungIndex(): number {
        return this.rabByungIndex;
    }

    getSixtyCycle(): SixtyCycle {
        return SixtyCycle.fromIndex(6 * (this.elementIndex * 2 + this.zodiacIndex % 2) - 5 * this.zodiacIndex);
    }

    getZodiac(): Zodiac {
        return Zodiac.fromIndex(this.zodiacIndex);
    }

    getElement(): RabByungElement {
        return RabByungElement.fromIndex(this.elementIndex);
    }

    getName(): string {
        const digits: string[] = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
        const units: string[] = ['', '十', '百'];
        let n: number = this.rabByungIndex + 1;
        let s: string = '';
        let pos: number = 0;
        while (n > 0) {
            const digit: number = n % 10;
            if (digit > 0) {
                s = digits[digit] + units[pos] + s;
            } else if (s.length > 0) {
                s = digits[digit] + s;
            }
            n = Math.floor(n / 10);
            pos++;
        }

        if (s.indexOf('一十') === 0) {
            s = s.substring(1);
        }

        return I18n.getMessage(`第${s}饶迥${this.getElement()}${this.getZodiac()}年`);
    }

    next(n: number): RabByungYear {
        return RabByungYear.fromYear(this.getYear() + n);
    }

    getYear(): number {
        return 1024 + this.rabByungIndex * 60 + this.getSixtyCycle().getIndex();
    }

    getLeapMonth(): number {
        let y: number = 1;
        let m: number = 4;
        let t: number = 1;
        const currentYear: number = this.getYear();
        while (y < currentYear) {
            const i: number = m + 31 + t;
            y += 2;
            m = i - 23;
            if (i > 35) {
                y += 1;
                m -= 12;
            }
            t = 1 - t;
        }

        return y == currentYear ? m : 0;
    }

    getSolarYear(): SolarYear {
        return SolarYear.fromYear(this.getYear());
    }

    getFirstMonth(): RabByungMonth {
        return RabByungMonth.fromYm(this.getYear(), 1);
    }

    getMonthCount(): number {
        return this.getLeapMonth() < 1 ? 12 : 13;
    }

    getMonths(): RabByungMonth[] {
        const l: RabByungMonth[] = [];
        const y: number = this.getYear();
        const leapMonth: number = this.getLeapMonth();
        for (let i: number = 1; i < 13; i++) {
            l.push(RabByungMonth.fromYm(y, i));
            if (i === leapMonth) {
                l.push(RabByungMonth.fromYm(y, -i));
            }
        }

        return l;
    }
}
