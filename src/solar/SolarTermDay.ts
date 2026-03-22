import { AbstractCultureDay } from "../base/AbstractCultureDay";
import { SolarTerm } from "./SolarTerm";

export class SolarTermDay extends AbstractCultureDay {
    constructor(solarTerm: SolarTerm, dayIndex: number) {
        super(solarTerm, dayIndex);
    }

    getSolarTerm(): SolarTerm {
        return this.culture as SolarTerm;
    }
}
