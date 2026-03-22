import { AbstractCulture } from "../base/AbstractCulture";
import { Duty } from "../culture/Duty";
import { HeavenStem } from "../sixtyCycle/HeavenStem";
import { SixtyCycle } from "../sixtyCycle/SixtyCycle";
import { SolarDay } from "../solar/SolarDay";
import { SolarTerm } from "../solar/SolarTerm";
import { SolarTime } from "../solar/SolarTime";
import { ThreePillars } from "../culture/ThreePillars";
import { I18n } from "../base/I18n";

export class EightChar extends AbstractCulture {
    protected threePillars: ThreePillars;
    protected hour: SixtyCycle;

    constructor(year: SixtyCycle | string, month: SixtyCycle | string, day: SixtyCycle | string, hour: SixtyCycle | string) {
        super();
        this.threePillars = new ThreePillars(year, month, day);
        this.hour = hour instanceof SixtyCycle ? hour : SixtyCycle.fromName(hour);
    }

    getYear(): SixtyCycle {
        return this.threePillars.getYear();
    }

    getMonth(): SixtyCycle {
        return this.threePillars.getMonth();
    }

    getDay(): SixtyCycle {
        return this.threePillars.getDay();
    }

    getHour(): SixtyCycle {
        return this.hour;
    }

    getFetalOrigin(): SixtyCycle {
        const m: SixtyCycle = this.getMonth();
        return SixtyCycle.fromIndex(m.getHeavenStem().next(1).getIndex() * 6 - m.getEarthBranch().next(3).getIndex() * 5);
    }

    getFetalBreath(): SixtyCycle {
        const d: SixtyCycle = this.getDay();
        return SixtyCycle.fromIndex(d.getHeavenStem().next(5).getIndex() * 6 + d.getEarthBranch().getIndex() * 5 - 65);
    }

    getOwnSign(): SixtyCycle {
        return SixtyCycle.fromIndex(this.getYear().getHeavenStem().getIndex() * 12 + (27 - this.getMonth().getEarthBranch().getIndex() - this.hour.getEarthBranch().getIndex()) % 12 + 2);
    }

    getBodySign(): SixtyCycle {
        return SixtyCycle.fromIndex(this.getYear().getHeavenStem().getIndex() * 12 + (11 + this.getMonth().getEarthBranch().getIndex() + this.hour.getEarthBranch().getIndex()) % 12 + 2);
    }

    /** @deprecated */
    getDuty(): Duty {
        return Duty.fromIndex(this.getDay().getEarthBranch().getIndex() - this.getMonth().getEarthBranch().getIndex());
    }

    getName(): string {
        return I18n.getMessage(`${this.threePillars} ${this.hour}`);
    }

    getSolarTimes(startYear: number, endYear: number): SolarTime[] {
        const l: SolarTime[] = [];
        const year: SixtyCycle = this.getYear();
        const month: SixtyCycle = this.getMonth();
        const day: SixtyCycle = this.getDay();
        let m: number = month.getEarthBranch().next(-2).getIndex();
        if (!HeavenStem.fromIndex((year.getHeavenStem().getIndex() + 1) * 2 + m).equals(month.getHeavenStem())) {
            return l;
        }

        let y: number = year.next(-57).getIndex() + 1;
        m *= 2;
        const h: number = this.hour.getEarthBranch().getIndex() * 2;
        const hours: number[] = h == 0 ? [0, 23] : [h];
        const baseYear: number = startYear - 1;
        if (baseYear > y) {
            y += 60 * ~~(Math.ceil((baseYear - y) / 60.0));
        }

        while (y <= endYear) {
            // 立春为寅月的开始
            let term: SolarTerm = SolarTerm.fromIndex(y, 3);
            // 节令推移，年干支和月干支就都匹配上了
            if (m > 0) {
                term = term.next(m);
            }
            const solarTime: SolarTime = term.getJulianDay().getSolarTime();
            if (solarTime.getYear() >= startYear) {
                // 日干支和节令干支的偏移值
                let solarDay: SolarDay = solarTime.getSolarDay();
                const d: number = day.next(-solarDay.getLunarDay().getSixtyCycle().getIndex()).getIndex();
                if (d > 0) {
                    // 从节令推移天数
                    solarDay = solarDay.next(d);
                }
                for (let i: number = 0, j: number = hours.length; i < j; i++) {
                    let mi: number = 0;
                    let s: number = 0;
                    const hour: number = hours[i];
                    if (d == 0 && hour == solarTime.getHour()) {
                        // 如果正好是节令当天，且小时和节令的小时数相等的极端情况，把分钟和秒钟带上
                        mi = solarTime.getMinute();
                        s = solarTime.getSecond();
                    }
                    let time: SolarTime = SolarTime.fromYmdHms(solarDay.getYear(), solarDay.getMonth(), solarDay.getDay(), hour, mi, s);
                    if (d == 30) {
                        time = time.next(-3600);
                    }
                    // 验证一下
                    if (time.getLunarHour().getEightChar().equals(this)) {
                        l.push(time);
                    }
                }
            }
            y += 60;
        }

        return l;
    }
}
