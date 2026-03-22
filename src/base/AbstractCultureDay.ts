import { AbstractCulture } from "./AbstractCulture";
import { Culture } from "./types";
import { I18n } from "./I18n";

export abstract class AbstractCultureDay extends AbstractCulture {
    protected culture: AbstractCulture;
    protected dayIndex: number;

    protected constructor(culture: AbstractCulture, dayIndex: number) {
        super();
        this.culture = culture;
        this.dayIndex = dayIndex;
    }

    getDayIndex(): number {
        return this.dayIndex;
    }

    protected getCulture(): Culture {
        return this.culture;
    }

    getName(): string {
        return I18n.getMessage(this.culture.getName());
    }

    toString(): string {
        return I18n.getMessage(`${this.culture}第${this.getDayIndex() + 1}天`);
    }
}
