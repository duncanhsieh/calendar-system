import { Constellation } from "../culture/Constellation";
import { DayUnit } from "../base/DayUnit";
import { Dog } from "../culture/Dog";
import { DogDay } from "../culture/DogDay";
import { HideHeavenStemType } from "../base/enums";
import { HideHeavenStem } from "../sixtyCycle/HideHeavenStem";
import { HideHeavenStemDay } from "../sixtyCycle/HideHeavenStemDay";
import { JulianDay } from "./JulianDay";
import { LegalHoliday } from "../festival/LegalHoliday";
import { LunarDay } from "../lunar/LunarDay";
import { LunarMonth } from "../lunar/LunarMonth";
import { Nine } from "../culture/Nine";
import { NineDay } from "../culture/NineDay";
import { Phase } from "../culture/Phase";
import { PhaseDay } from "../culture/PhaseDay";
import { Phenology } from "../culture/Phenology";
import { PhenologyDay } from "../culture/PhenologyDay";
import { PlumRain } from "../culture/PlumRain";
import { PlumRainDay } from "../culture/PlumRainDay";
import { RabByungDay } from "../rabByung/RabByungDay";
import { SixtyCycleDay } from "../sixtyCycle/SixtyCycleDay";
import { SolarFestival } from "../festival/SolarFestival";
import { SolarMonth } from "./SolarMonth";
import { SolarTerm } from "./SolarTerm";
import { SolarTermDay } from "./SolarTermDay";
import { SolarWeek } from "./SolarWeek";
import { Week } from "../culture/Week";
import { Event } from "../culture/Event";
import { I18n } from "../base/I18n";

export class SolarDay extends DayUnit {
    static NAMES: string[] = ['1日', '2日', '3日', '4日', '5日', '6日', '7日', '8日', '9日', '10日', '11日', '12日', '13日', '14日', '15日', '16日', '17日', '18日', '19日', '20日', '21日', '22日', '23日', '24日', '25日', '26日', '27日', '28日', '29日', '30日', '31日'];

    protected constructor(year: number | string, month: number | string, day: number | string) {
        const y: number = SolarDay.numeric(year, 'solar year');
        const m: number = SolarDay.numeric(month, 'solar month');
        const d: number = SolarDay.numeric(day, 'solar day');
        SolarDay.validate(y, m, d);
        super(y, m, d);
    }

    static validate(year: number, month: number, day: number): void {
        if (day < 1) {
            throw new Error(`illegal solar day: ${year}-${month}-${day}`);
        }

        if (1582 === year && 10 === month) {
            if ((day > 4 && day < 15) || day > 31) {
                throw new Error(`illegal solar day: ${year}-${month}-${day}`);
            }
        } else if (day > SolarMonth.fromYm(year, month).getDayCount()) {
            throw new Error(`illegal solar day: ${year}-${month}-${day}`);
        }
    }

    static fromYmd(year: number | string, month: number | string, day: number | string): SolarDay {
        return new SolarDay(year, month, day);
    }

    getSolarMonth(): SolarMonth {
        return SolarMonth.fromYm(this.getYear(), this.getMonth());
    }

    getWeek(): Week {
        return this.getJulianDay().getWeek();
    }

    getConstellation(): Constellation {
        const y: number = this.getMonth() * 100 + this.getDay();
        return Constellation.fromIndex(y > 1221 || y < 120 ? 9 : y < 219 ? 10 : y < 321 ? 11 : y < 420 ? 0 : y < 521 ? 1 : y < 622 ? 2 : y < 723 ? 3 : y < 823 ? 4 : y < 923 ? 5 : y < 1024 ? 6 : y < 1123 ? 7 : 8);
    }

    getName(): string {
        return I18n.getMessage(SolarDay.NAMES[this.getDay() - 1]);
    }

    toString(): string {
        return I18n.getMessage(this.getSolarMonth().toString() + this.getName());
    }

    next(n: number): SolarDay {
        return this.getJulianDay().next(n).getSolarDay();
    }

    isBefore(target: SolarDay): boolean {
        const aYear: number = this.getYear();
        const bYear: number = target.getYear();
        if (aYear !== bYear) {
            return aYear < bYear;
        }

        const aMonth: number = this.getMonth();
        const bMonth: number = target.getMonth();
        return aMonth !== bMonth ? aMonth < bMonth : this.getDay() < target.getDay();
    }

    isAfter(target: SolarDay): boolean {
        const aYear: number = this.getYear();
        const bYear: number = target.getYear();
        if (aYear !== bYear) {
            return aYear > bYear;
        }

        const aMonth: number = this.getMonth();
        const bMonth: number = target.getMonth();
        return aMonth !== bMonth ? aMonth > bMonth : this.getDay() > target.getDay();
    }

    getTerm(): SolarTerm {
        return this.getTermDay().getSolarTerm();
    }

    getTermDay(): SolarTermDay {
        let y: number = this.getYear();
        let i: number = this.getMonth() * 2;
        if (i == 24) {
            y += 1;
            i = 0;
        }

        let term: SolarTerm = SolarTerm.fromIndex(y, i + 1);
        let day: SolarDay = term.getSolarDay();
        while (this.isBefore(day)) {
            term = term.next(-1);
            day = term.getSolarDay();
        }

        return new SolarTermDay(term, this.subtract(day));
    }

    getSolarWeek(start: number): SolarWeek {
        const y: number = this.getYear();
        const m: number = this.getMonth();
        return SolarWeek.fromYm(y, m, Math.ceil((this.getDay() + SolarDay.fromYmd(y, m, 1).getWeek().next(-start).getIndex()) / 7.0) - 1, start);
    }

    getPhenologyDay(): PhenologyDay {
        const d: SolarTermDay = this.getTermDay();
        const dayIndex: number = d.getDayIndex();
        let index: number = ~~(dayIndex / 5);
        if (index > 2) {
            index = 2;
        }

        const term: SolarTerm = d.getSolarTerm();
        return new PhenologyDay(Phenology.fromIndex(term.getYear(), term.getIndex() * 3 + index), dayIndex - index * 5);
    }

    getPhenology(): Phenology {
        return this.getPhenologyDay().getPhenology();
    }

    getDogDay(): DogDay | null {
        const d0: SolarDay | null = Event.builder().termHeavenStem(12, 6, 20).build().getSolarDay(this.year);
        const d1: SolarDay | null = Event.builder().termHeavenStem(12, 6, 30).build().getSolarDay(this.year);
        const d2: SolarDay | null = Event.builder().termHeavenStem(15, 6, 0).build().getSolarDay(this.year);
        if (null == d0 || null == d1 || null == d2) {
            return null;
        }

        if (this.isBefore(d0) || this.isAfter(d2.next(9))) {
            return null;
        }

        if (!this.isBefore(d2)) {
            return new DogDay(Dog.fromIndex(2), this.subtract(d2));
        }

        return this.isBefore(d1) ? new DogDay(Dog.fromIndex(0), this.subtract(d0)) : new DogDay(Dog.fromIndex(1), this.subtract(d1));
    }

    getPlumRainDay(): PlumRainDay | null {
        const start: SolarDay | null = Event.builder().termHeavenStem(11, 2, 0).build().getSolarDay(this.year);
        const end: SolarDay | null = Event.builder().termEarthBranch(13, 7, 0).build().getSolarDay(this.year);
        if (null == start || null == end) {
            return null;
        }

        if (this.isBefore(start) || this.isAfter(end)) {
            return null;
        }

        return this.equals(end) ? new PlumRainDay(PlumRain.fromIndex(1), 0) : new PlumRainDay(PlumRain.fromIndex(0), this.subtract(start));
    }

    getHideHeavenStemDay(): HideHeavenStemDay {
        const dayCounts: number[] = [3, 5, 7, 9, 10, 30];
        let term: SolarTerm = this.getTerm();
        if (term.isQi()) {
            term = term.next(-1);
        }

        let dayIndex: number = this.subtract(term.getSolarDay());
        const startIndex: number = (term.getIndex() - 1) * 3;
        const data: string = '93705542220504xx1513904541632524533533105544806564xx7573304542018584xx95'.substring(startIndex, startIndex + 6);
        let days: number = 0;
        let heavenStemIndex: number = 0;
        let typeIndex: number = 0;
        while (typeIndex < 3) {
            const i: number = typeIndex * 2;
            const d: string = data.substring(i, i + 1);
            let count: number = 0;
            if (d != 'x') {
                heavenStemIndex = parseInt(d, 10);
                count = dayCounts[parseInt(data.substring(i + 1, i + 2), 10)];
                days += count;
            }
            if (dayIndex <= days) {
                dayIndex -= days - count;
                break;
            }
            typeIndex++;
        }

        let type: HideHeavenStemType;
        if (typeIndex == 0) {
            type = HideHeavenStemType.RESIDUAL;
        } else if (typeIndex == 1) {
            type = HideHeavenStemType.MIDDLE;
        } else {
            type = HideHeavenStemType.MAIN;
        }

        return new HideHeavenStemDay(new HideHeavenStem(heavenStemIndex, type), dayIndex);
    }

    getNineDay(): NineDay | null {
        const year: number = this.getYear();
        let start: SolarDay = SolarTerm.fromIndex(year + 1, 0).getSolarDay();
        if (this.isBefore(start)) {
            start = SolarTerm.fromIndex(year, 0).getSolarDay();
        }

        const end: SolarDay = start.next(81);
        if (this.isBefore(start) || !this.isBefore(end)) {
            return null;
        }

        const days: number = this.subtract(start);
        return new NineDay(Nine.fromIndex(~~(days / 9)), days % 9);
    }

    getIndexInYear(): number {
        return this.subtract(SolarDay.fromYmd(this.getYear(), 1, 1));
    }

    subtract(target: SolarDay): number {
        return ~~(this.getJulianDay().subtract(target.getJulianDay()));
    }

    getJulianDay(): JulianDay {
        return JulianDay.fromYmdHms(this.getYear(), this.getMonth(), this.getDay(), 0, 0, 0);
    }

    getLunarDay(): LunarDay {
        let m: LunarMonth = LunarMonth.fromYm(this.getYear(), this.getMonth());
        let days: number = this.subtract(m.getFirstJulianDay().getSolarDay());
        while (days < 0) {
            m = m.next(-1);
            days += m.getDayCount();
        }

        return LunarDay.fromYmd(m.getYear(), m.getMonthWithLeap(), days + 1);
    }

    getRabByungDay(): RabByungDay {
        return RabByungDay.fromSolarDay(this);
    }

    getSixtyCycleDay(): SixtyCycleDay {
        return SixtyCycleDay.fromSolarDay(this);
    }

    getLegalHoliday(): LegalHoliday | null {
        return LegalHoliday.fromYmd(this.getYear(), this.getMonth(), this.getDay());
    }

    getFestival(): SolarFestival | null {
        return SolarFestival.fromYmd(this.getYear(), this.getMonth(), this.getDay());
    }

    getPhaseDay(): PhaseDay {
        const month: LunarMonth = this.getLunarDay().getLunarMonth().next(1);
        let p: Phase = Phase.fromIndex(month.getYear(), month.getMonthWithLeap(), 0);
        let d: SolarDay = p.getSolarDay();
        while (d.isAfter(this)) {
            p = p.next(-1);
            d = p.getSolarDay();
        }

        return new PhaseDay(p, this.subtract(d));
    }

    getPhase(): Phase {
        return this.getPhaseDay().getPhase();
    }
}
