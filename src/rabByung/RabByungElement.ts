import { Element } from "../culture/Element";
import { I18n } from "../base/I18n";

export class RabByungElement extends Element {
    protected constructor(indexOrName: number | string) {
        super((typeof indexOrName === 'number') ? indexOrName : (indexOrName + '').replace('铁', '金'));
    }

    static fromIndex(index: number | string): RabByungElement {
        return new RabByungElement(RabByungElement.numeric(index, 'rab-byung element index'));
    }

    static fromName(name: string): RabByungElement {
        return new RabByungElement(name);
    }

    next(n: number): RabByungElement {
        return RabByungElement.fromIndex(this.nextIndex(n));
    }

    getReinforce(): RabByungElement {
        return this.next(1);
    }

    getRestrain(): RabByungElement {
        return this.next(2);
    }

    getReinforced(): RabByungElement {
        return this.next(-1);
    }

    getRestrained(): RabByungElement {
        return this.next(-2);
    }

    getName(): string {
        return I18n.getMessage(super.getName().replace('金', '铁'));
    }
}
