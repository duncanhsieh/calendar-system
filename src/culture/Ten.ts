import { LoopTyme } from "../base/LoopTyme";

export class Ten extends LoopTyme {
    static NAMES: string[] = ['甲子', '甲戌', '甲申', '甲午', '甲辰', '甲寅'];

    protected constructor(indexOrName: number | string) {
        super(Ten.NAMES, indexOrName);
    }

    static fromIndex(index: number | string): Ten {
        return new Ten(Ten.numeric(index, 'ten index'));
    }

    static fromName(name: string): Ten {
        return new Ten(name);
    }

    next(n: number): Ten {
        return Ten.fromIndex(this.nextIndex(n));
    }
}
