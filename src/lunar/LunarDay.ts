import { DayUnit } from "../base/DayUnit";
import { Direction } from "../culture/Direction";
import { Duty } from "../culture/Duty";
import { FetusDay } from "../culture/FetusDay";
import { God } from "../culture/God";
import { LunarFestival } from "../festival/LunarFestival";
import { LunarHour } from "./LunarHour";
import { LunarMonth } from "./LunarMonth";
import { MinorRen } from "../culture/MinorRen";
import { NineStar } from "../culture/NineStar";
import { Phase } from "../culture/Phase";
import { PhaseDay } from "../culture/PhaseDay";
import { SixStar } from "../culture/SixStar";
import { SixtyCycle } from "../sixtyCycle/SixtyCycle";
import { SixtyCycleDay } from "../sixtyCycle/SixtyCycleDay";
import { SolarDay } from "../solar/SolarDay";
import { SolarTerm } from "../solar/SolarTerm";
import { Taboo } from "../culture/Taboo";
import { ThreePillars } from "../culture/ThreePillars";
import { TwelveStar } from "../culture/TwelveStar";
import { TwentyEightStar } from "../culture/TwentyEightStar";
import { Week } from "../culture/Week";
import { Element } from "../culture/Element";
import { I18n } from "../base/I18n";

export class LunarDay extends DayUnit {
    static NAMES: string[] = ['初一', '初二', '初三', '初四', '初五', '初六', '初七', '初八', '初九', '初十', '十一', '十二', '十三', '十四', '十五', '十六', '十七', '十八', '十九', '二十', '廿一', '廿二', '廿三', '廿四', '廿五', '廿六', '廿七', '廿八', '廿九', '三十'];

    protected constructor(year: number | string, month: number | string, day: number | string) {
        const y: number = LunarDay.numeric(year, 'lunar year');
        const m: number = LunarDay.numeric(month, 'lunar month');
        const d: number = LunarDay.numeric(day, 'lunar day');
        LunarDay.validate(y, m, d);
        super(y, m, d);
    }

    static validate(year: number, month: number, day: number): void {
        if (day < 1) {
            throw new Error(`illegal day ${day}`);
        }

        const m: LunarMonth = LunarMonth.fromYm(year, month);
        if (day > m.getDayCount()) {
            throw new Error(`illegal day ${day} in ${m}`);
        }
    }

    static fromYmd(year: number | string, month: number | string, day: number | string): LunarDay {
        return new LunarDay(year, month, day);
    }

    getLunarMonth(): LunarMonth {
        return LunarMonth.fromYm(this.getYear(), this.getMonth());
    }

    getName(): string {
        return I18n.getMessage(LunarDay.NAMES[this.getDay() - 1]);
    }

    toString(): string {
        return I18n.getMessage(this.getLunarMonth().toString() + this.getName());
    }

    next(n: number): LunarDay {
        return this.getSolarDay().next(n).getLunarDay();
    }

    isBefore(target: LunarDay): boolean {
        const aYear: number = this.getYear();
        const bYear: number = target.getYear();
        if (aYear !== bYear) {
            return aYear < bYear;
        }

        const aMonth: number = this.getMonth();
        const bMonth: number = target.getMonth();
        if (aMonth !== bMonth) {
            const t: number = Math.abs(bMonth);
            return aMonth == t || Math.abs(aMonth) < t;
        }

        return this.getDay() < target.getDay();
    }

    isAfter(target: LunarDay): boolean {
        const aYear: number = this.getYear();
        const bYear: number = target.getYear();
        if (aYear !== bYear) {
            return aYear > bYear;
        }

        const aMonth: number = this.getMonth();
        const bMonth: number = target.getMonth();
        if (aMonth != bMonth) {
            const t: number = Math.abs(aMonth);
            return t == bMonth || t > Math.abs(bMonth);
        }

        return this.getDay() > target.getDay();
    }

    getWeek(): Week {
        return this.getSolarDay().getWeek();
    }

    /** @deprecated */
    getYearSixtyCycle(): SixtyCycle {
        return this.getSixtyCycleDay().getYear();
    }

    /** @deprecated */
    getMonthSixtyCycle(): SixtyCycle {
        return this.getSixtyCycleDay().getMonth();
    }

    getSixtyCycle(): SixtyCycle {
        return SixtyCycle.fromIndex(~~(this.getLunarMonth().getFirstJulianDay().next(this.day - 12).getDay()));
    }

    getDuty(): Duty {
        return this.getSixtyCycleDay().getDuty();
    }

    getTwelveStar(): TwelveStar {
        return this.getSixtyCycleDay().getTwelveStar();
    }

    getNineStar(): NineStar {
        const d: SolarDay = this.getSolarDay();
        const y: number = d.getYear();
        const winterSolstice: SolarDay = SolarTerm.fromIndex(y, 0).getSolarDay();
        const summerSolstice: SolarDay = SolarTerm.fromIndex(y, 12).getSolarDay();
        const nextWinterSolstice: SolarDay = SolarTerm.fromIndex(y + 1, 0).getSolarDay();
        const w: SolarDay = winterSolstice.next(winterSolstice.getLunarDay().getSixtyCycle().stepsCloseTo(0));
        const s: SolarDay = summerSolstice.next(summerSolstice.getLunarDay().getSixtyCycle().stepsCloseTo(0));
        const n: SolarDay = nextWinterSolstice.next(nextWinterSolstice.getLunarDay().getSixtyCycle().stepsCloseTo(0));
        if (d.isBefore(w)) {
            return NineStar.fromIndex(w.subtract(d) - 1);
        }

        if (d.isBefore(s)) {
            return NineStar.fromIndex(d.subtract(w));
        }

        return NineStar.fromIndex(d.isBefore(n) ? n.subtract(d) - 1 : d.subtract(n));
    }

    getJupiterDirection(): Direction {
        const index: number = this.getSixtyCycle().getIndex();
        return index % 12 < 6 ? Element.fromIndex(~~(index / 12)).getDirection() : this.getLunarMonth().getLunarYear().getJupiterDirection();
    }

    getFetusDay(): FetusDay {
        return FetusDay.fromLunarDay(this);
    }

    getPhaseDay(): PhaseDay {
        const today: SolarDay = this.getSolarDay();
        const m: LunarMonth = this.getLunarMonth().next(1);
        let p: Phase = Phase.fromIndex(m.getYear(), m.getMonthWithLeap(), 0);
        let d: SolarDay = p.getSolarDay();
        while (d.isAfter(today)) {
            p = p.next(-1);
            d = p.getSolarDay();
        }

        return new PhaseDay(p, today.subtract(d));
    }

    getPhase(): Phase {
        return this.getPhaseDay().getPhase();
    }

    getSolarDay(): SolarDay {
        return this.getLunarMonth().getFirstJulianDay().next(this.getDay() - 1).getSolarDay();
    }

    getSixtyCycleDay(): SixtyCycleDay {
        return this.getSolarDay().getSixtyCycleDay();
    }

    getTwentyEightStar(): TwentyEightStar {
        return TwentyEightStar.fromIndex([10, 18, 26, 6, 14, 22, 2][this.getSolarDay().getWeek().getIndex()]).next(-7 * this.getSixtyCycle().getEarthBranch().getIndex());
    }

    getFestival(): LunarFestival | null {
        return LunarFestival.fromYmd(this.getYear(), this.getMonth(), this.getDay());
    }

    getSixStar(): SixStar {
        return SixStar.fromIndex((Math.abs(this.getMonth()) + this.getDay() - 2) % 6);
    }

    getGods(): God[] {
        return this.getSixtyCycleDay().getGods();
    }

    getRecommends(): Taboo[] {
        return this.getSixtyCycleDay().getRecommends();
    }

    getAvoids(): Taboo[] {
        return this.getSixtyCycleDay().getAvoids();
    }

    getHours(): LunarHour[] {
        const l: LunarHour[] = [];
        const y: number = this.getYear();
        const m: number = this.getMonth();
        const d: number = this.getDay();
        l.push(LunarHour.fromYmdHms(y, m, d, 0, 0, 0));
        for (let i: number = 0; i < 24; i += 2) {
            l.push(LunarHour.fromYmdHms(y, m, d, i + 1, 0, 0));
        }

        return l;
    }

    getMinorRen(): MinorRen {
        return this.getLunarMonth().getMinorRen().next(this.getDay() - 1);
    }

    getThreePillars(): ThreePillars {
        return this.getSixtyCycleDay().getThreePillars();
    }
}
