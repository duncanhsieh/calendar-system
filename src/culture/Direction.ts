import { Land } from "./Land";
import { LoopTyme } from "../base/LoopTyme";
import { Element } from "./Element";

export class Direction extends LoopTyme {
    static NAMES: string[] = ['北', '西南', '东', '东南', '中', '西北', '西', '东北', '南'];

    protected constructor(indexOrName: number | string) {
        super(Direction.NAMES, indexOrName);
    }

    static fromIndex(index: number | string): Direction {
        return new Direction(Direction.numeric(index, 'direction index'));
    }

    static fromName(name: string): Direction {
        return new Direction(name);
    }

    next(n: number): Direction {
        return Direction.fromIndex(this.nextIndex(n));
    }

    getLand(): Land {
        return Land.fromIndex(this.index);
    }

    getElement(): Element {
        return Element.fromIndex([4, 2, 0, 0, 2, 3, 3, 2, 1][this.index]);
    }
}
