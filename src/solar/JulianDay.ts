import { AbstractTyme } from "../base/AbstractTyme";
import { SolarDay } from "./SolarDay";
import { SolarTime } from "./SolarTime";
import { Week } from "../culture/Week";
import { I18n } from "../base/I18n";

export class JulianDay extends AbstractTyme {
    static J2000: number = 2451545;
    protected day: number;

    protected constructor(day: number | string) {
        super();
        this.day = JulianDay.numeric(day, 'julian day');
    }

    static fromJulianDay(day: number | string): JulianDay {
        return new JulianDay(day);
    }

    static fromYmdHms(year: number | string, month: number | string, day: number | string, hour: number | string, minute: number | string, second: number | string): JulianDay {
        let y: number = JulianDay.numeric(year, 'year');
        let m: number = JulianDay.numeric(month, 'month');
        const h: number = JulianDay.numeric(hour, 'hour');
        const i: number = JulianDay.numeric(minute, 'minute');
        const s: number = JulianDay.numeric(second, 'second');
        const d: number = JulianDay.numeric(day, 'day') + ((s / 60 + i) / 60 + h) / 24;
        let n: number = 0;
        const g: boolean = y * 372 + m * 31 + ~~(d) >= 588829;
        if (m <= 2) {
            m += 12;
            y--;
        }

        if (g) {
            n = ~~(y * 0.01);
            n = 2 - n + ~~(n * 0.25);
        }

        return JulianDay.fromJulianDay(~~(365.25 * (y + 4716)) + ~~(30.6001 * (m + 1)) + d + n - 1524.5);
    }

    getDay(): number {
        return this.day;
    }

    getName(): string {
        return I18n.getMessage(`${this.day}`)
    }

    next(n: number): JulianDay {
        return JulianDay.fromJulianDay(this.day + n);
    }

    getSolarDay(): SolarDay {
        return this.getSolarTime().getSolarDay();
    }

    getSolarTime(): SolarTime {
        let d: number = ~~(this.day + 0.5);
        let f: number = this.day + 0.5 - d;
        if (d >= 2299161) {
            const c: number = ~~((d - 1867216.25) / 36524.25);
            d += 1 + c - ~~(c * 0.25);
        }

        d += 1524;
        let y: number = ~~((d - 122.1) / 365.25);
        d -= ~~(365.25 * y);
        let m: number = ~~(d / 30.601);
        d -= ~~(30.601 * m);
        if (m > 13) {
            m -= 12;
        } else {
            y -= 1;
        }

        m -= 1;
        y -= 4715;
        f *= 24;
        const hour: number = ~~(f);
        f -= hour;
        f *= 60;
        const minute: number = ~~(f);
        f -= minute;
        f *= 60;
        const second: number = Math.round(f);
        return second < 60 ? SolarTime.fromYmdHms(y, m, d, hour, minute, second) : SolarTime.fromYmdHms(y, m, d, hour, minute, second - 60).next(60);
    }

    getWeek(): Week {
        return Week.fromIndex(~~(this.day + 0.5) + 7000001);
    }

    subtract(target: JulianDay): number {
        return this.day - target.getDay();
    }
}
