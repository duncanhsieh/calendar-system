import { Direction } from "./Direction";
import { LoopTyme } from "../base/LoopTyme";

export class Land extends LoopTyme {
    static NAMES: string[] = ['玄天', '朱天', '苍天', '阳天', '钧天', '幽天', '颢天', '变天', '炎天'];

    protected constructor(indexOrName: number | string) {
        super(Land.NAMES, indexOrName);
    }

    static fromIndex(index: number | string): Land {
        return new Land(Land.numeric(index, 'land index'));
    }

    static fromName(name: string): Land {
        return new Land(name);
    }

    next(n: number): Land {
        return Land.fromIndex(this.nextIndex(n));
    }

    getDirection(): Direction {
        return Direction.fromIndex(this.index);
    }
}
