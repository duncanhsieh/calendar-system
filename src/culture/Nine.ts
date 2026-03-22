import { LoopTyme } from "../base/LoopTyme";

export class Nine extends LoopTyme {
    static NAMES: string[] = ['一九', '二九', '三九', '四九', '五九', '六九', '七九', '八九', '九九'];

    protected constructor(indexOrName: number | string) {
        super(Nine.NAMES, indexOrName);
    }

    static fromIndex(index: number | string): Nine {
        return new Nine(Nine.numeric(index, 'nine index'));
    }

    static fromName(name: string): Nine {
        return new Nine(name);
    }

    next(n: number): Nine {
        return Nine.fromIndex(this.nextIndex(n));
    }
}
