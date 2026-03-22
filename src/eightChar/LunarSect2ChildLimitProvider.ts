import { AbstractChildLimitProvider } from "./AbstractChildLimitProvider";
import { ChildLimitInfo } from "./ChildLimitInfo";
import { SolarTerm } from "../solar/SolarTerm";
import { SolarTime } from "../solar/SolarTime";

export class LunarSect2ChildLimitProvider extends AbstractChildLimitProvider {
    getInfo(birthTime: SolarTime, term: SolarTerm): ChildLimitInfo {
        let minutes: number = ~~(Math.abs(term.getJulianDay().getSolarTime().subtract(birthTime)) / 60);
        const year: number = ~~(minutes / 4320);
        minutes %= 4320;
        const month: number = ~~(minutes / 360);
        minutes %= 360;
        const day: number = ~~(minutes / 12);
        minutes %= 12;
        const hour: number = minutes * 2;
        return this.next(birthTime, year, month, day, hour, 0, 0);
    }
}
