import { JulianDay } from "./JulianDay";
import { LunarDay } from "../lunar/LunarDay";
import { LunarHour } from "../lunar/LunarHour";
import { LunarMonth } from "../lunar/LunarMonth";
import { Phase } from "../culture/Phase";
import { Phenology } from "../culture/Phenology";
import { SecondUnit } from "../base/SecondUnit";
import { SixtyCycleHour } from "../sixtyCycle/SixtyCycleHour";
import { SolarDay } from "./SolarDay";
import { SolarTerm } from "./SolarTerm";
import { I18n } from "../base/I18n";

export class SolarTime extends SecondUnit {
    protected constructor(year: number | string, month: number | string, day: number | string, hour: number | string, minute: number | string, second: number | string) {
        const y: number = SolarTime.numeric(year, 'solar year');
        const m: number = SolarTime.numeric(month, 'solar month');
        const d: number = SolarTime.numeric(day, 'solar day');
        const h: number = SolarTime.numeric(hour, 'hour');
        const n: number = SolarTime.numeric(minute, 'minute');
        const s: number = SolarTime.numeric(second, 'second');
        SolarTime.validate(y, m, d, h, n, s);
        super(y, m, d, h, n, s);
    }

    static validate(year: number, month: number, day: number, hour: number, minute: number, second: number): void {
        SecondUnit.validate(year, month, day, hour, minute, second);
        SolarDay.validate(year, month, day);
    }

    static fromYmdHms(year: number | string, month: number | string, day: number | string, hour: number | string, minute: number | string, second: number | string): SolarTime {
        return new SolarTime(year, month, day, hour, minute, second);
    }

    getSolarDay(): SolarDay {
        return SolarDay.fromYmd(this.getYear(), this.getMonth(), this.getDay());
    }

    getName(): string {
        const h: string = (this.hour < 10 ? '0' : '') + this.hour;
        const m: string = (this.minute < 10 ? '0' : '') + this.minute;
        const s: string = (this.second < 10 ? '0' : '') + this.second;
        return I18n.getMessage(`${h}:${m}:${s}`);
    }

    toString(): string {
        return I18n.getMessage(`${this.getSolarDay()} ${this.getName()}`);
    }

    next(n: number): SolarTime {
        const h: number = this.getHour();
        const m: number = this.getMinute();
        const s: number = this.getSecond();
        if (n == 0) {
            return SolarTime.fromYmdHms(this.getYear(), this.getMonth(), this.getDay(), h, m, s);
        }

        let ts: number = s + n;
        let tm: number = m + ~~(ts / 60);
        ts %= 60;
        if (ts < 0) {
            ts += 60;
            tm -= 1;
        }

        let th: number = h + ~~(tm / 60);
        tm %= 60;
        if (tm < 0) {
            tm += 60;
            th -= 1;
        }

        let td: number = ~~(th / 24);
        th %= 24;
        if (th < 0) {
            th += 24;
            td -= 1;
        }

        const d: SolarDay = this.getSolarDay().next(td);
        return SolarTime.fromYmdHms(d.getYear(), d.getMonth(), d.getDay(), th, tm, ts);
    }

    isBefore(target: SolarTime): boolean {
        const aDay: SolarDay = this.getSolarDay();
        const bDay: SolarDay = target.getSolarDay();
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

    isAfter(target: SolarTime): boolean {
        const aDay: SolarDay = this.getSolarDay();
        const bDay: SolarDay = target.getSolarDay();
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

    getTerm(): SolarTerm {
        let term: SolarTerm = this.getSolarDay().getTerm();
        if (this.isBefore(term.getJulianDay().getSolarTime())) {
            term = term.next(-1);
        }

        return term;
    }

    getPhenology(): Phenology {
        let p: Phenology = this.getSolarDay().getPhenology();
        if (this.isBefore(p.getJulianDay().getSolarTime())) {
            p = p.next(-1);
        }

        return p;
    }

    getJulianDay(): JulianDay {
        return JulianDay.fromYmdHms(this.getYear(), this.getMonth(), this.getDay(), this.getHour(), this.getMinute(), this.getSecond());
    }

    subtract(target: SolarTime): number {
        let days: number = this.getSolarDay().subtract(target.getSolarDay());
        const cs: number = this.getHour() * 3600 + this.getMinute() * 60 + this.getSecond();
        const ts: number = target.getHour() * 3600 + target.getMinute() * 60 + target.getSecond();
        let seconds: number = cs - ts;
        if (seconds < 0) {
            seconds += 86400;
            days--;
        }

        seconds += days * 86400;
        return seconds;
    }

    getLunarHour(): LunarHour {
        const d: LunarDay = this.getSolarDay().getLunarDay();
        return LunarHour.fromYmdHms(d.getYear(), d.getMonth(), d.getDay(), this.getHour(), this.getMinute(), this.getSecond());
    }

    getSixtyCycleHour(): SixtyCycleHour {
        return SixtyCycleHour.fromSolarTime(this);
    }

    getPhase(): Phase {
        const month: LunarMonth = this.getLunarHour().getLunarDay().getLunarMonth().next(1);
        let p: Phase = Phase.fromIndex(month.getYear(), month.getMonthWithLeap(), 0);
        while (p.getSolarTime().isAfter(this)) {
            p = p.next(-1);
        }

        return p;
    }
}
