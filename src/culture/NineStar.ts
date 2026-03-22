import { Dipper } from "./Dipper";
import { Direction } from "./Direction";
import { LoopTyme } from "../base/LoopTyme";
import { Element } from "./Element";
import { I18n } from "../base/I18n";

export class NineStar extends LoopTyme {
    static NAMES: string[] = ['一', '二', '三', '四', '五', '六', '七', '八', '九'];

    protected constructor(indexOrName: number | string) {
        super(NineStar.NAMES, indexOrName);
    }

    static fromIndex(index: number | string): NineStar {
        return new NineStar(NineStar.numeric(index, 'nine star index'));
    }

    static fromName(name: string): NineStar {
        return new NineStar(name);
    }

    next(n: number): NineStar {
        return NineStar.fromIndex(this.nextIndex(n));
    }

    getColor(): string {
        return I18n.getMessage(['白', '黑', '碧', '绿', '黄', '白', '赤', '白', '紫'][this.index]);
    }

    getElement(): Element {
        return Element.fromIndex([4, 2, 0, 0, 2, 3, 3, 2, 1][this.index]);
    }

    getDipper(): Dipper {
        return Dipper.fromIndex(this.index);
    }

    getDirection(): Direction {
        return Direction.fromIndex(this.index);
    }

    toString(): string {
        return I18n.getMessage(this.getName() + this.getColor() + this.getElement());
    }
}
