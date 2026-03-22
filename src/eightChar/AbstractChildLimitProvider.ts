import { ChildLimitInfo } from "./ChildLimitInfo";
import { SolarMonth } from "../solar/SolarMonth";
import { SolarTerm } from "../solar/SolarTerm";
import { SolarTime } from "../solar/SolarTime";
import { ChildLimitProvider } from "../base/types";

export abstract class AbstractChildLimitProvider implements ChildLimitProvider {
    abstract getInfo(birthTime: SolarTime, term: SolarTerm): ChildLimitInfo;

    next(birthTime: SolarTime, addYear: number, addMonth: number, addDay: number, addHour: number, addMinute: number, addSecond: number): ChildLimitInfo {
        let d: number = birthTime.getDay() + addDay;
        let h: number = birthTime.getHour() + addHour;
        let mi: number = birthTime.getMinute() + addMinute;
        let s: number = birthTime.getSecond() + addSecond;
        mi += ~~(s / 60);
        s %= 60;
        h += ~~(mi / 60);
        mi %= 60;
        d += ~~(h / 24);
        h %= 24;
        let sm: SolarMonth = SolarMonth.fromYm(birthTime.getYear() + addYear, birthTime.getMonth()).next(addMonth);
        let dc: number = sm.getDayCount();
        while (d > dc) {
            d -= dc;
            sm = sm.next(1);
            dc = sm.getDayCount();
        }

        return new ChildLimitInfo(birthTime, SolarTime.fromYmdHms(sm.getYear(), sm.getMonth(), d, h, mi, s), addYear, addMonth, addDay, addHour, addMinute);
    }
}
