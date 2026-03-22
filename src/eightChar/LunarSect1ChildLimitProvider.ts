import { AbstractChildLimitProvider } from "./AbstractChildLimitProvider";
import { ChildLimitInfo } from "./ChildLimitInfo";
import { SolarTerm } from "../solar/SolarTerm";
import { SolarTime } from "../solar/SolarTime";

export class LunarSect1ChildLimitProvider extends AbstractChildLimitProvider {
    getInfo(birthTime: SolarTime, term: SolarTerm): ChildLimitInfo {
        const termTime: SolarTime = term.getJulianDay().getSolarTime();
        let end: SolarTime = termTime;
        let start: SolarTime = birthTime;
        if (birthTime.isAfter(termTime)) {
            end = birthTime;
            start = termTime;
        }

        const endTimeZhiIndex: number = (end.getHour() == 23) ? 11 : end.getLunarHour().getIndexInDay();
        const startTimeZhiIndex: number = (start.getHour() == 23) ? 11 : start.getLunarHour().getIndexInDay();
        let hourDiff: number = endTimeZhiIndex - startTimeZhiIndex;
        let dayDiff: number = end.getSolarDay().subtract(start.getSolarDay());
        if (hourDiff < 0) {
            hourDiff += 12;
            dayDiff--;
        }

        const monthDiff: number = ~~(hourDiff * 10 / 30);
        let month: number = dayDiff * 4 + monthDiff;
        const day: number = hourDiff * 10 - monthDiff * 30;
        const year: number = ~~(month / 12);
        month = month - year * 12;
        return this.next(birthTime, year, month, day, 0, 0, 0);
    }
}
