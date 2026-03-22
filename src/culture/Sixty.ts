import { LoopTyme } from "../base/LoopTyme";

export class Sixty extends LoopTyme {
    static NAMES: string[] = ['上元', '中元', '下元'];

    protected constructor(indexOrName: number | string) {
        super(Sixty.NAMES, indexOrName);
    }

    static fromIndex(index: number | string): Sixty {
        return new Sixty(Sixty.numeric(index, 'sixty index'));
    }

    static fromName(name: string): Sixty {
        return new Sixty(name);
    }

    next(n: number): Sixty {
        return Sixty.fromIndex(this.nextIndex(n));
    }
}
