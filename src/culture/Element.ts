import { Direction } from "./Direction";
import { LoopTyme } from "../base/LoopTyme";

export class Element extends LoopTyme {
    static NAMES: string[] = ['木', '火', '土', '金', '水'];

    protected constructor(indexOrName: number | string) {
        super(Element.NAMES, indexOrName);
    }

    static fromIndex(index: number | string): Element {
        return new Element(Element.numeric(index, 'element index'));
    }

    static fromName(name: string): Element {
        return new Element(name);
    }

    next(n: number): Element {
        return Element.fromIndex(this.nextIndex(n));
    }

    getReinforce(): Element {
        return this.next(1);
    }

    getRestrain(): Element {
        return this.next(2);
    }

    getReinforced(): Element {
        return this.next(-1);
    }

    getRestrained(): Element {
        return this.next(-2);
    }

    getDirection(): Direction {
        return Direction.fromIndex([2, 8, 4, 6, 0][this.index]);
    }
}
