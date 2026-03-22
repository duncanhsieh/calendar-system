import { AbstractCultureDay } from "../base/AbstractCultureDay";
import { Phase } from "./Phase";

export class PhaseDay extends AbstractCultureDay {
    constructor(phase: Phase, dayIndex: number) {
        super(phase, dayIndex);
    }

    getPhase(): Phase {
        return this.culture as Phase;
    }
}
