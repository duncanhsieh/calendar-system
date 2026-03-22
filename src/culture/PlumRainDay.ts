import { AbstractCultureDay } from "../base/AbstractCultureDay";
import { PlumRain } from "./PlumRain";
import { I18n } from "../base/I18n";

export class PlumRainDay extends AbstractCultureDay {
    constructor(plumRain: PlumRain, dayIndex: number) {
        super(plumRain, dayIndex);
    }

    getPlumRain(): PlumRain {
        return this.culture as PlumRain;
    }

    toString(): string {
        return I18n.getMessage(this.getPlumRain().getIndex() == 0 ? super.toString() : this.culture.getName());
    }
}
