import { AbstractCulture } from "../base/AbstractCulture";
import { HeavenStem } from "../sixtyCycle/HeavenStem";
import { SixtyCycle } from "../sixtyCycle/SixtyCycle";
import { SolarDay } from "../solar/SolarDay";
import { SolarTerm } from "../solar/SolarTerm";
import { I18n } from "../base/I18n";

export class ThreePillars extends AbstractCulture {
    protected year: SixtyCycle;
    protected month: SixtyCycle;
    protected day: SixtyCycle;

    constructor(year: SixtyCycle | string, month: SixtyCycle | string, day: SixtyCycle | string) {
        super();
        this.year = year instanceof SixtyCycle ? year : SixtyCycle.fromName(year);
        this.month = month instanceof SixtyCycle ? month : SixtyCycle.fromName(month);
        this.day = day instanceof SixtyCycle ? day : SixtyCycle.fromName(day);
    }

    getYear(): SixtyCycle {
        return this.year;
    }

    getMonth(): SixtyCycle {
        return this.month;
    }

    getDay(): SixtyCycle {
        return this.day;
    }

    getName(): string {
        return I18n.getMessage(`${this.year} ${this.month} ${this.day}`);
    }

    getSolarDays(startYear: number, endYear: number): SolarDay[] {
        const l: SolarDay[] = [];
        let m: number = this.month.getEarthBranch().next(-2).getIndex();
        if (!HeavenStem.fromIndex((this.year.getHeavenStem().getIndex() + 1) * 2 + m).equals(this.month.getHeavenStem())) {
            return l;
        }

        let y: number = this.year.next(-57).getIndex() + 1;
        m *= 2;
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
            let solarDay: SolarDay = term.getSolarDay();
            if (solarDay.getYear() >= startYear) {
                // 日干支和节令干支的偏移值
                const d: number = this.day.next(-solarDay.getLunarDay().getSixtyCycle().getIndex()).getIndex();
                if (d > 0) {
                    // 从节令推移天数
                    solarDay = solarDay.next(d);
                }
                // 验证一下
                if (solarDay.getSixtyCycleDay().getThreePillars().equals(this)) {
                    l.push(solarDay);
                }
            }
            y += 60;
        }

        return l;
    }
}
