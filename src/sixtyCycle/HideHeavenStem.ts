import { AbstractCulture } from "../base/AbstractCulture";
import { HideHeavenStemType } from "../base/enums";
import { HeavenStem } from "./HeavenStem";
import { I18n } from "../base/I18n";

export class HideHeavenStem extends AbstractCulture {
    protected heavenStem: HeavenStem;
    protected type: HideHeavenStemType;

    constructor(heavenStem: HeavenStem | string | number, type: HideHeavenStemType) {
        super();
        if (typeof heavenStem === 'number') {
            this.heavenStem = HeavenStem.fromIndex(heavenStem);
        } else if (typeof heavenStem === 'string') {
            this.heavenStem = HeavenStem.fromName(heavenStem);
        } else {
            this.heavenStem = heavenStem;
        }

        this.type = type;
    }

    getName(): string {
        return I18n.getMessage(this.heavenStem.getName());
    }

    getHeavenStem(): HeavenStem {
        return this.heavenStem;
    }

    getType(): HideHeavenStemType {
        return this.type;
    }
}
