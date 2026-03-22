import { Event } from "./Event";
import { EventManager } from "./EventManager";
import { EventType } from "../base/enums";

export class EventBuilder {
    protected _name: string;
    protected data: string[];

    constructor() {
        this._name = '';
        this.data = ['@', '_', '_', '_', '_', '_', '0', '0', '0'];
    }

    name(n: string): EventBuilder {
        this._name = n;
        return this;
    }

    static encodeType(t: EventType): string {
        let n: number = 0;
        switch (t) {
            case EventType.SOLAR_WEEK:
                n = 1;
                break;
            case EventType.LUNAR_DAY:
                n = 2;
                break;
            case EventType.TERM_DAY:
                n = 3;
                break;
            case EventType.TERM_HS:
                n = 4;
                break;
            case EventType.TERM_EB:
                n = 5;
                break;
        }
        return EventManager.CHARS.charAt(n);
    }

    protected content(t: EventType, a: number, b: number, c: number): EventBuilder {
        this.data[1] = EventBuilder.encodeType(t);
        this.data[2] = EventManager.CHARS.charAt(31 + a);
        this.data[3] = EventManager.CHARS.charAt(31 + b);
        this.data[4] = EventManager.CHARS.charAt(31 + c);
        return this;
    }

    solarDay(solarMonth: number, solarDay: number, delayDays: number): EventBuilder {
        return this.content(EventType.SOLAR_DAY, solarMonth, solarDay, delayDays);
    }

    lunarDay(lunarMonth: number, lunarDay: number, delayDays: number): EventBuilder {
        return this.content(EventType.LUNAR_DAY, lunarMonth, lunarDay, delayDays);
    }

    solarWeek(solarMonth: number, weekIndex: number, week: number): EventBuilder {
        return this.content(EventType.SOLAR_WEEK, solarMonth, weekIndex, week);
    }

    termDay(termIndex: number, delayDays: number): EventBuilder {
        return this.content(EventType.TERM_DAY, termIndex, 0, delayDays);
    }

    termHeavenStem(termIndex: number, heavenStemIndex: number, delayDays: number): EventBuilder {
        return this.content(EventType.TERM_HS, termIndex, heavenStemIndex, delayDays);
    }

    termEarthBranch(termIndex: number, earthBranchIndex: number, delayDays: number): EventBuilder {
        return this.content(EventType.TERM_EB, termIndex, earthBranchIndex, delayDays);
    }

    startYear(year: number): EventBuilder {
        const size: number = EventManager.CHARS.length;
        let n: number = year;
        for (let i: number = 0; i < 3; i++) {
            this.data[8 - i] = EventManager.CHARS.charAt(n % size);
            n /= size;
        }
        return this;
    }

    offset(days: number): EventBuilder {
        this.data[5] = EventManager.CHARS.charAt(31 + days);
        return this;
    }

    build(): Event {
        return new Event(this._name, this.data.join(''));
    }
}
