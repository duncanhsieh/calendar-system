import { AbstractChildLimitProvider } from "./AbstractChildLimitProvider";
import { ChildLimitInfo } from "./ChildLimitInfo";
import { SolarTerm } from "../solar/SolarTerm";
import { SolarTime } from "../solar/SolarTime";

export class DefaultChildLimitProvider extends AbstractChildLimitProvider {
    getInfo(birthTime: SolarTime, term: SolarTerm): ChildLimitInfo {
        let seconds: number = Math.abs(term.getJulianDay().getSolarTime().subtract(birthTime));
        const year: number = ~~(seconds / 259200);
        seconds %= 259200;
        const month: number = ~~(seconds / 21600);
        seconds %= 21600;
        const day: number = ~~(seconds / 720);
        seconds %= 720;
        const hour: number = ~~(seconds / 30);
        seconds %= 30;
        const minute: number = seconds * 2;
        return this.next(birthTime, year, month, day, hour, minute, 0);
    }
}
