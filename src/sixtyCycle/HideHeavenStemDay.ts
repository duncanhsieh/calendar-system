import { AbstractCultureDay } from "../base/AbstractCultureDay";
import { HeavenStem } from "./HeavenStem";
import { HideHeavenStem } from "./HideHeavenStem";
import { I18n } from "../base/I18n";

export class HideHeavenStemDay extends AbstractCultureDay {
    constructor(hideHeavenStem: HideHeavenStem, dayIndex: number) {
        super(hideHeavenStem, dayIndex);
    }

    getHideHeavenStem(): HideHeavenStem {
        return this.culture as HideHeavenStem;
    }

    getName(): string {
        const heavenStem: HeavenStem = this.getHideHeavenStem().getHeavenStem();
        return I18n.getMessage(heavenStem.getName() + heavenStem.getElement().getName());
    }

    toString(): string {
        return I18n.getMessage(`${this.getName()}第${this.getDayIndex() + 1}天`);
    }
}
