import { LoopTyme } from "../base/LoopTyme";

export class SixStar extends LoopTyme {
    static NAMES: string[] = ['先胜', '友引', '先负', '佛灭', '大安', '赤口'];

    protected constructor(indexOrName: number | string) {
        super(SixStar.NAMES, indexOrName);
    }

    static fromIndex(index: number | string): SixStar {
        return new SixStar(SixStar.numeric(index, 'six star index'));
    }

    static fromName(name: string): SixStar {
        return new SixStar(name);
    }

    next(n: number): SixStar {
        return SixStar.fromIndex(this.nextIndex(n));
    }
}
