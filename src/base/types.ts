import { ChildLimitInfo } from "../eightChar/ChildLimitInfo";
import { EightChar } from "../eightChar/EightChar";
import { LunarHour } from "../lunar/LunarHour";
import { SolarTerm } from "../solar/SolarTerm";
import { SolarTime } from "../solar/SolarTime";

export interface Culture {
    getName(): string;
    toString(): string;
}

export interface Tyme extends Culture {
    next(n: number): Tyme | null;
}

export interface EightCharProvider {
    getEightChar(hour: LunarHour): EightChar;
}

export interface ChildLimitProvider {
    getInfo(birthTime: SolarTime, term: SolarTerm): ChildLimitInfo;
}
