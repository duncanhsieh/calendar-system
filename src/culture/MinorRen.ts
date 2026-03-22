import { LoopTyme } from "../base/LoopTyme";
import { Luck } from "./Luck";
import { Element } from "./Element";

export class MinorRen extends LoopTyme {
    static NAMES: string[] = ['大安', '留连', '速喜', '赤口', '小吉', '空亡'];

    protected constructor(indexOrName: number | string) {
        super(MinorRen.NAMES, indexOrName);
    }

    static fromIndex(index: number | string): MinorRen {
        return new MinorRen(MinorRen.numeric(index, 'minor ren index'));
    }

    static fromName(name: string): MinorRen {
        return new MinorRen(name);
    }

    next(n: number): MinorRen {
        return MinorRen.fromIndex(this.nextIndex(n));
    }

    getLuck(): Luck {
        return Luck.fromIndex(this.index % 2);
    }

    getElement(): Element {
        return Element.fromIndex([0, 4, 1, 3, 0, 2][this.index]);
    }
}
