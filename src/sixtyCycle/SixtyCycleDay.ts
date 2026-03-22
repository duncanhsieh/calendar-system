import { AbstractTyme } from "../base/AbstractTyme";
import { Direction } from "../culture/Direction";
import { Duty } from "../culture/Duty";
import { FetusDay } from "../culture/FetusDay";
import { God } from "../culture/God";
import { NineStar } from "../culture/NineStar";
import { SixtyCycle } from "./SixtyCycle";
import { SixtyCycleHour } from "./SixtyCycleHour";
import { SixtyCycleMonth } from "./SixtyCycleMonth";
import { SixtyCycleYear } from "./SixtyCycleYear";
import { SolarDay } from "../solar/SolarDay";
import { SolarTerm } from "../solar/SolarTerm";
import { SolarTime } from "../solar/SolarTime";
import { Taboo } from "../culture/Taboo";
import { ThreePillars } from "../culture/ThreePillars";
import { TwelveStar } from "../culture/TwelveStar";
import { TwentyEightStar } from "../culture/TwentyEightStar";
import { Element } from "../culture/Element";
import { I18n } from "../base/I18n";

export class SixtyCycleDay extends AbstractTyme {
    protected solarDay: SolarDay;
    protected month: SixtyCycleMonth;
    protected day: SixtyCycle;

    constructor(solarDay: SolarDay, month: SixtyCycleMonth, day: SixtyCycle) {
        super();
        this.solarDay = solarDay;
        this.month = month;
        this.day = day;
    }

    static fromSolarDay(solarDay: SolarDay): SixtyCycleDay {
        const term: SolarTerm = solarDay.getTerm();
        const index: number = term.getIndex();
        const offset: number = index < 3 ? (index === 0 ? -2 : -1) : Math.floor((index - 3) / 2);
        const month: SixtyCycleMonth = SixtyCycleYear.fromYear(term.getYear()).getFirstMonth().next(offset);
        return new SixtyCycleDay(solarDay, month, SixtyCycle.fromIndex(solarDay.subtract(SolarDay.fromYmd(2000, 1, 7))));
    }

    getSolarDay(): SolarDay {
        return this.solarDay;
    }

    getSixtyCycleMonth(): SixtyCycleMonth {
        return this.month;
    }

    getYear(): SixtyCycle {
        return this.month.getYear();
    }

    getMonth(): SixtyCycle {
        return this.month.getSixtyCycle();
    }

    getSixtyCycle(): SixtyCycle {
        return this.day;
    }

    getName(): string {
        return I18n.getMessage(this.day.getName() + '日');
    }

    toString(): string {
        return I18n.getMessage(this.month.toString() + this.getName());
    }

    next(n: number): SixtyCycleDay {
        return SixtyCycleDay.fromSolarDay(this.solarDay.next(n));
    }

    getDuty(): Duty {
        return Duty.fromIndex(this.getSixtyCycle().getEarthBranch().getIndex() - this.getMonth().getEarthBranch().getIndex());
    }

    getTwelveStar(): TwelveStar {
        return TwelveStar.fromIndex(this.getSixtyCycle().getEarthBranch().getIndex() + (8 - this.getMonth().getEarthBranch().getIndex() % 6) * 2);
    }

    getNineStar(): NineStar {
        const y: number = this.solarDay.getYear();
        const winterSolstice: SolarDay = SolarTerm.fromIndex(y, 0).getSolarDay();
        const summerSolstice: SolarDay = SolarTerm.fromIndex(y, 12).getSolarDay();
        const nextWinterSolstice: SolarDay = SolarTerm.fromIndex(y + 1, 0).getSolarDay();
        const w: SolarDay = winterSolstice.next(winterSolstice.getLunarDay().getSixtyCycle().stepsCloseTo(0));
        const s: SolarDay = summerSolstice.next(summerSolstice.getLunarDay().getSixtyCycle().stepsCloseTo(0));
        const n: SolarDay = nextWinterSolstice.next(nextWinterSolstice.getLunarDay().getSixtyCycle().stepsCloseTo(0));
        if (this.solarDay.isBefore(w)) {
            return NineStar.fromIndex(w.subtract(this.solarDay) - 1);
        }

        if (this.solarDay.isBefore(s)) {
            return NineStar.fromIndex(this.solarDay.subtract(w));
        }

        return NineStar.fromIndex(this.solarDay.isBefore(n) ? n.subtract(this.solarDay) - 1 : this.solarDay.subtract(n));
    }

    getJupiterDirection(): Direction {
        const index: number = this.getSixtyCycle().getIndex();
        return index % 12 < 6 ? Element.fromIndex(~~(index / 12)).getDirection() : this.month.getSixtyCycleYear().getJupiterDirection();
    }

    getFetusDay(): FetusDay {
        return FetusDay.fromSixtyCycleDay(this);
    }

    getTwentyEightStar(): TwentyEightStar {
        return TwentyEightStar.fromIndex([10, 18, 26, 6, 14, 22, 2][this.solarDay.getWeek().getIndex()]).next(-7 * this.day.getEarthBranch().getIndex());
    }

    getGods(): God[] {
        return God.getDayGods(this.getMonth(), this.day);
    }

    getRecommends(): Taboo[] {
        return Taboo.getDayRecommends(this.getMonth(), this.day);
    }

    getAvoids(): Taboo[] {
        return Taboo.getDayAvoids(this.getMonth(), this.day);
    }

    getHours(): SixtyCycleHour[] {
        const l: SixtyCycleHour[] = [];
        const d: SolarDay = this.solarDay.next(-1);
        let h: SixtyCycleHour = SixtyCycleHour.fromSolarTime(SolarTime.fromYmdHms(d.getYear(), d.getMonth(), d.getDay(), 23, 0, 0));
        l.push(h);
        for (let i: number = 0; i < 11; i++) {
            h = h.next(7200);
            l.push(h);
        }

        return l;
    }

    getThreePillars(): ThreePillars {
        return new ThreePillars(this.getYear(), this.getMonth(), this.getSixtyCycle());
    }
}
