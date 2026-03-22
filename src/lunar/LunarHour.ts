import { DefaultEightCharProvider } from "../eightChar/DefaultEightCharProvider";
import { EarthBranch } from "../sixtyCycle/EarthBranch";
import { EightChar } from "../eightChar/EightChar";
import { HeavenStem } from "../sixtyCycle/HeavenStem";
import { LunarDay } from "./LunarDay";
import { MinorRen } from "../culture/MinorRen";
import { NineStar } from "../culture/NineStar";
import { SecondUnit } from "../base/SecondUnit";
import { SixtyCycle } from "../sixtyCycle/SixtyCycle";
import { SixtyCycleHour } from "../sixtyCycle/SixtyCycleHour";
import { SolarDay } from "../solar/SolarDay";
import { SolarTerm } from "../solar/SolarTerm";
import { SolarTime } from "../solar/SolarTime";
import { Taboo } from "../culture/Taboo";
import { TwelveStar } from "../culture/TwelveStar";
import { EightCharProvider } from "../base/types";
import { I18n } from "../base/I18n";

export class LunarHour extends SecondUnit {
    static provider: EightCharProvider = new DefaultEightCharProvider();

    protected constructor(year: number | string, month: number | string, day: number | string, hour: number | string, minute: number | string, second: number | string) {
        const y: number = LunarHour.numeric(year, 'lunar year');
        const m: number = LunarHour.numeric(month, 'lunar month');
        const d: number = LunarHour.numeric(day, 'lunar day');
        const h: number = LunarHour.numeric(hour, 'hour');
        const n: number = LunarHour.numeric(minute, 'minute');
        const s: number = LunarHour.numeric(second, 'second');
        LunarHour.validate(y, m, d, h, n, s);
        super(y, m, d, h, n, s);
    }

    static validate(year: number, month: number, day: number, hour: number, minute: number, second: number): void {
        SecondUnit.validate(year, month, day, hour, minute, second);
        LunarDay.validate(year, month, day);
    }

    static fromYmdHms(year: number | string, month: number | string, day: number | string, hour: number | string, minute: number | string, second: number | string): LunarHour {
        return new LunarHour(year, month, day, hour, minute, second);
    }

    getLunarDay(): LunarDay {
        return LunarDay.fromYmd(this.getYear(), this.getMonth(), this.getDay());
    }

    getName(): string {
        return I18n.getMessage(EarthBranch.fromIndex(this.getIndexInDay()).getName() + '时');
    }

    toString(): string {
        return I18n.getMessage(`${this.getLunarDay()}${this.getSixtyCycle().getName()}时`);
    }

    getIndexInDay(): number {
        return ~~((this.getHour() + 1) / 2);
    }

    next(n: number): LunarHour {
        const h: number = this.getHour();
        const m: number = this.getMinute();
        const s: number = this.getSecond();
        if (n == 0) {
            return LunarHour.fromYmdHms(this.getYear(), this.getMonth(), this.getDay(), h, m, s);
        }

        const t: number = h + n * 2;
        const diff: number = t < 0 ? -1 : 1;
        let r: number = Math.abs(t);
        let days: number = ~~(r / 24) * diff;
        r = (r % 24) * diff;
        if (r < 0) {
            r += 24;
            days--;
        }

        const d: LunarDay = this.getLunarDay().next(days);
        return LunarHour.fromYmdHms(d.getYear(), d.getMonth(), d.getDay(), r, m, s);
    }

    isBefore(target: LunarHour): boolean {
        const aDay: LunarDay = this.getLunarDay();
        const bDay: LunarDay = target.getLunarDay();
        if (!aDay.equals(bDay)) {
            return aDay.isBefore(bDay);
        }

        const aHour: number = this.getHour();
        const bHour: number = target.getHour();
        if (aHour !== bHour) {
            return aHour < bHour;
        }

        const aMinute: number = this.getMinute();
        const bMinute: number = target.getMinute();
        return aMinute !== bMinute ? aMinute < bMinute : this.getSecond() < target.getSecond();
    }

    isAfter(target: LunarHour): boolean {
        const aDay: LunarDay = this.getLunarDay();
        const bDay: LunarDay = target.getLunarDay();
        if (!aDay.equals(bDay)) {
            return aDay.isAfter(bDay);
        }

        const aHour: number = this.getHour();
        const bHour: number = target.getHour();
        if (aHour !== bHour) {
            return aHour > bHour;
        }

        const aMinute: number = this.getMinute();
        const bMinute: number = target.getMinute();
        return aMinute !== bMinute ? aMinute > bMinute : this.getSecond() > target.getSecond();
    }

    /** @deprecated */
    getYearSixtyCycle(): SixtyCycle {
        return this.getSixtyCycleHour().getYear();
    }

    /** @deprecated */
    getMonthSixtyCycle(): SixtyCycle {
        return this.getSixtyCycleHour().getMonth();
    }

    /** @deprecated */
    getDaySixtyCycle(): SixtyCycle {
        return this.getSixtyCycleHour().getDay();
    }

    getSixtyCycle(): SixtyCycle {
        let e: number = this.getIndexInDay();
        let h: HeavenStem = this.getLunarDay().getSixtyCycle().getHeavenStem();
        if (this.hour >= 23) {
            h = h.next(1);
            e = 0;
        }

        return SixtyCycle.fromIndex(h.getIndex() * 12 + e);
    }

    getTwelveStar(): TwelveStar {
        return TwelveStar.fromIndex(this.getSixtyCycle().getEarthBranch().getIndex() + (8 - this.getSixtyCycleHour().getDay().getEarthBranch().getIndex() % 6) * 2);
    }

    getNineStar(): NineStar {
        const d: LunarDay = this.getLunarDay();
        const solar: SolarDay = d.getSolarDay();
        const dongZhi: SolarTerm = SolarTerm.fromIndex(solar.getYear(), 0);
        const earthBranchIndex: number = this.getIndexInDay() % 12;
        let index: number = [8, 5, 2][d.getSixtyCycle().getEarthBranch().getIndex() % 3];
        if (!solar.isBefore(dongZhi.getJulianDay().getSolarDay()) && solar.isBefore(dongZhi.next(12).getJulianDay().getSolarDay())) {
            index = 8 + earthBranchIndex - index;
        } else {
            index -= earthBranchIndex;
        }

        return NineStar.fromIndex(index);
    }

    getSolarTime(): SolarTime {
        const d: SolarDay = this.getLunarDay().getSolarDay();
        return SolarTime.fromYmdHms(d.getYear(), d.getMonth(), d.getDay(), this.getHour(), this.getMinute(), this.getSecond());
    }

    getSixtyCycleHour(): SixtyCycleHour {
        return this.getSolarTime().getSixtyCycleHour();
    }

    getEightChar(): EightChar {
        return LunarHour.provider.getEightChar(this);
    }

    getRecommends(): Taboo[] {
        return Taboo.getHourRecommends(this.getSixtyCycleHour().getDay(), this.getSixtyCycle());
    }

    getAvoids(): Taboo[] {
        return Taboo.getHourAvoids(this.getSixtyCycleHour().getDay(), this.getSixtyCycle());
    }

    getMinorRen(): MinorRen {
        return this.getLunarDay().getMinorRen().next(this.getIndexInDay());
    }
}
