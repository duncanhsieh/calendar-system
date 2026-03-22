import { AbstractCultureDay } from "../base/AbstractCultureDay";
import { Phenology } from "./Phenology";

export class PhenologyDay extends AbstractCultureDay {
    constructor(phenology: Phenology, dayIndex: number) {
        super(phenology, dayIndex);
    }

    getPhenology(): Phenology {
        return this.culture as Phenology;
    }
}
