import { AbstractCulture } from "../base/AbstractCulture";
import { EventBuilder } from "./EventBuilder";
import { EventType } from "../base/enums";
import { EventManager } from "./EventManager";
import { LunarDay } from "../lunar/LunarDay";
import { LunarMonth } from "../lunar/LunarMonth";
import { SolarDay } from "../solar/SolarDay";
import { SolarMonth } from "../solar/SolarMonth";
import { SolarTerm } from "../solar/SolarTerm";
import { I18n } from "../base/I18n";

export class Event extends AbstractCulture {
    protected name: string;
    protected data: string;

    constructor(name: string, data: string) {
        Event.validate(data);
        super();
        this.name = name;
        this.data = data;
    }

    static validate(data: string): void {
        if (data.length != 9) {
            throw new Error(`illegal event data: ${data}`);
        }
    }

    static builder(): EventBuilder {
        return new EventBuilder();
    }

    static fromName(name: string): Event | null {
        const matcher: RegExpExecArray | null = new RegExp(EventManager.REGEX + `(${name})`, 'g').exec(EventManager.DATA);
        return matcher ? new Event(name, matcher[1]) : null;
    }

    getType(): EventType {
        switch (EventManager.CHARS.indexOf(this.data.charAt(1))) {
            case 1: return EventType.SOLAR_WEEK;
            case 2: return EventType.LUNAR_DAY;
            case 3: return EventType.TERM_DAY;
            case 4: return EventType.TERM_HS;
            case 5: return EventType.TERM_EB;
            default: return EventType.SOLAR_DAY;
        }
    }

    getName(): string {
        return I18n.getMessage(this.name);
    }

    getData(): string {
        return I18n.getMessage(this.data);
    }

    getStartYear(): number {
        let n: number = 0;
        const size: number = EventManager.CHARS.length;
        for (let i: number = 0; i < 3; i++) {
            n = n * size + EventManager.CHARS.indexOf(this.data.charAt(6 + i));
        }

        return n;
    }

    static fromSolarDay(d: SolarDay): Event[] {
        const l: Event[] = [];
        const events: Event[] = Event.all();
        for (let i: number = 0, j: number = events.length; i < j; i++) {
            const e: Event = events[i];
            const day: SolarDay | null = e.getSolarDay(d.getYear());
            if (day && d.equals(day)) {
                l.push(e);
            }
        }

        return l;
    }

    static all(): Event[] {
        const l: Event[] = [];
        const reg: RegExp = new RegExp(EventManager.REGEX + `(.[^@]+)`, 'g');
        let matcher: RegExpExecArray | null;
        while (matcher = reg.exec(EventManager.DATA)) {
            l.push(new Event(matcher[2], matcher[1]));
        }

        return l;
    }

    getSolarDay(year: number): SolarDay | null {
        if (year < this.getStartYear()) {
            return null;
        }

        let d: SolarDay | null = null;
        switch (this.getType()) {
            case EventType.SOLAR_DAY:
                d = this.getSolarDayBySolarDay(year);
                break;
            case EventType.SOLAR_WEEK:
                d = this.getSolarDayByWeek(year);
                break;
            case EventType.LUNAR_DAY:
                d = this.getSolarDayByLunarDay(year);
                break;
            case EventType.TERM_DAY:
                d = this.getSolarDayByTerm(year);
                break;
            case EventType.TERM_HS:
                d = this.getSolarDayByTermHeavenStem(year);
                break;
            case EventType.TERM_EB:
                d = this.getSolarDayByTermEarthBranch(year);
                break;
        }

        if (null == d) {
            return null;
        }

        const offset: number = EventManager.CHARS.indexOf(this.data.charAt(5)) - 31;
        return 0 == offset ? d : d.next(offset);
    }

    getSolarDayBySolarDay(year: number): SolarDay | null {
        let y: number = year;
        let m: number = EventManager.CHARS.indexOf(this.data.charAt(2)) - 31;
        if (m > 12) {
            m = 1;
            y += 1;
        }

        const d: number = EventManager.CHARS.indexOf(this.data.charAt(3)) - 31;
        const delay: number = EventManager.CHARS.indexOf(this.data.charAt(4)) - 31;
        const month: SolarMonth = SolarMonth.fromYm(y, m);
        const lastDay: number = month.getDayCount();
        if (d > lastDay) {
            if (0 == delay) {
                return null;
            }
            return delay < 0 ? SolarDay.fromYmd(y, m, d + delay) : SolarDay.fromYmd(y, m, lastDay).next(delay);
        }

        return SolarDay.fromYmd(y, m, d);
    }

    getSolarDayByLunarDay(year: number): SolarDay | null {
        let y: number = year;
        let m: number = EventManager.CHARS.indexOf(this.data.charAt(2)) - 31;
        if (m > 12) {
            m = 1;
            y += 1;
        }

        const d: number = EventManager.CHARS.indexOf(this.data.charAt(3)) - 31;
        const delay: number = EventManager.CHARS.indexOf(this.data.charAt(4)) - 31;
        const month: LunarMonth = LunarMonth.fromYm(y, m);
        const lastDay: number = month.getDayCount();
        if (d > lastDay) {
            if (0 == delay) {
                return null;
            }
            return delay < 0 ? LunarDay.fromYmd(y, m, d + delay).getSolarDay() : LunarDay.fromYmd(y, m, lastDay).getSolarDay().next(delay);
        }

        return LunarDay.fromYmd(y, m, d).getSolarDay();
    }

    getSolarDayByWeek(year: number): SolarDay | null {
        const n: number = EventManager.CHARS.indexOf(this.data.charAt(3)) - 31;
        if (n === 0) {
            return null;
        }

        const m: SolarMonth = SolarMonth.fromYm(year, EventManager.CHARS.indexOf(this.data.charAt(2)) - 31);
        const w: number = EventManager.CHARS.indexOf(this.data.charAt(4)) - 31;
        if (n > 0) {
            // 当月第1天
            const d: SolarDay = m.getFirstDay();
            // 往后找第几个星期几
            return d.next(d.getWeek().stepsTo(w) + 7 * n - 7);
        }

        const d: SolarDay = SolarDay.fromYmd(year, m.getMonth(), m.getDayCount());
        return d.next(d.getWeek().stepsBackTo(w) + 7 * n + 7);
    }

    getSolarDayByTerm(year: number): SolarDay {
        const offset: number = EventManager.CHARS.indexOf(this.data.charAt(4)) - 31;
        const d: SolarDay = SolarTerm.fromIndex(year, EventManager.CHARS.indexOf(this.data.charAt(2)) - 31).getSolarDay();
        return 0 == offset ? d : d.next(offset);
    }

    getSolarDayByTermHeavenStem(year: number): SolarDay | null {
        const d: SolarDay = this.getSolarDayByTerm(year);
        return d.next(d.getLunarDay().getSixtyCycle().getHeavenStem().stepsTo(EventManager.CHARS.indexOf(this.data.charAt(3)) - 31));
    }

    getSolarDayByTermEarthBranch(year: number): SolarDay | null {
        const d: SolarDay = this.getSolarDayByTerm(year);
        return d.next(d.getLunarDay().getSixtyCycle().getEarthBranch().stepsTo(EventManager.CHARS.indexOf(this.data.charAt(3)) - 31));
    }
}
