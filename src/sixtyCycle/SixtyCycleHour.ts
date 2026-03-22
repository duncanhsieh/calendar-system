import { AbstractTyme } from "../base/AbstractTyme";
import { EightChar } from "../eightChar/EightChar";
import { LunarDay } from "../lunar/LunarDay";
import { LunarHour } from "../lunar/LunarHour";
import { LunarMonth } from "../lunar/LunarMonth";
import { LunarYear } from "../lunar/LunarYear";
import { NineStar } from "../culture/NineStar";
import { SixtyCycle } from "./SixtyCycle";
import { SixtyCycleDay } from "./SixtyCycleDay";
import { SixtyCycleMonth } from "./SixtyCycleMonth";
import { SixtyCycleYear } from "./SixtyCycleYear";
import { SolarDay } from "../solar/SolarDay";
import { SolarTerm } from "../solar/SolarTerm";
import { SolarTime } from "../solar/SolarTime";
import { Taboo } from "../culture/Taboo";
import { TwelveStar } from "../culture/TwelveStar";
import { I18n } from "../base/I18n";

export class SixtyCycleHour extends AbstractTyme {
    protected solarTime: SolarTime;
    protected day: SixtyCycleDay;
    protected hour: SixtyCycle;

    public constructor(solarTime: SolarTime) {
        super();
        const solarYear: number = solarTime.getYear();
        const springSolarTime: SolarTime = SolarTerm.fromIndex(solarYear, 3).getJulianDay().getSolarTime();
        const lunarHour: LunarHour = solarTime.getLunarHour();
        const lunarDay: LunarDay = lunarHour.getLunarDay();
        let lunarYear: LunarYear = lunarDay.getLunarMonth().getLunarYear();
        if (lunarYear.getYear() == solarYear) {
            if (solarTime.isBefore(springSolarTime)) {
                lunarYear = lunarYear.next(-1);
            }
        } else if (lunarYear.getYear() < solarYear) {
            if (!solarTime.isBefore(springSolarTime)) {
                lunarYear = lunarYear.next(1);
            }
        }

        const term: SolarTerm = solarTime.getTerm();
        let index: number = term.getIndex() - 3;
        if (index < 0 && term.getJulianDay().getSolarTime().isAfter(SolarTerm.fromIndex(solarYear, 3).getJulianDay().getSolarTime())) {
            index += 24;
        }

        const d: SixtyCycle = lunarDay.getSixtyCycle();
        this.solarTime = solarTime;
        this.day = new SixtyCycleDay(solarTime.getSolarDay(), new SixtyCycleMonth(SixtyCycleYear.fromYear(lunarYear.getYear()), LunarMonth.fromYm(solarYear, 1).getSixtyCycle().next(~~Math.floor(index * 0.5))), solarTime.getHour() < 23 ? d : d.next(1));
        this.hour = lunarHour.getSixtyCycle();
    }

    static fromSolarTime(solarTime: SolarTime): SixtyCycleHour {
        return new SixtyCycleHour(solarTime);
    }

    getYear(): SixtyCycle {
        return this.day.getYear();
    }

    getMonth(): SixtyCycle {
        return this.day.getMonth();
    }

    getDay(): SixtyCycle {
        return this.day.getSixtyCycle();
    }

    getSixtyCycle(): SixtyCycle {
        return this.hour;
    }

    getSixtyCycleDay(): SixtyCycleDay {
        return this.day;
    }

    getSolarTime(): SolarTime {
        return this.solarTime;
    }

    getName(): string {
        return I18n.getMessage(this.hour.getName() + '时');
    }

    toString(): string {
        return I18n.getMessage(`${this.day}${this.getName()}`);
    }

    getIndexInDay(): number {
        const h: number = this.solarTime.getHour();
        return h === 23 ? 0 : ~~((h + 1) / 2);
    }

    next(n: number): SixtyCycleHour {
        return SixtyCycleHour.fromSolarTime(this.solarTime.next(n));
    }

    getTwelveStar(): TwelveStar {
        return TwelveStar.fromIndex(this.hour.getEarthBranch().getIndex() + (8 - this.getDay().getEarthBranch().getIndex() % 6) * 2);
    }

    getNineStar(): NineStar {
        const solar: SolarDay = this.solarTime.getSolarDay();
        const dongZhi: SolarTerm = SolarTerm.fromIndex(solar.getYear(), 0);
        const earthBranchIndex: number = this.getIndexInDay() % 12;
        let index: number = [8, 5, 2][this.getDay().getEarthBranch().getIndex() % 3];
        if (!solar.isBefore(dongZhi.getJulianDay().getSolarDay()) && solar.isBefore(dongZhi.next(12).getJulianDay().getSolarDay())) {
            index = 8 + earthBranchIndex - index;
        } else {
            index -= earthBranchIndex;
        }

        return NineStar.fromIndex(index);
    }

    getEightChar(): EightChar {
        return new EightChar(this.getYear(), this.getMonth(), this.getDay(), this.hour);
    }

    getRecommends(): Taboo[] {
        return Taboo.getHourRecommends(this.getDay(), this.hour);
    }

    getAvoids(): Taboo[] {
        return Taboo.getHourAvoids(this.getDay(), this.hour);
    }
}
