import { LoopTyme } from "../base/LoopTyme";

export class ThreePhenology extends LoopTyme {
    static NAMES: string[] = ['初候', '二候', '三候'];

    protected constructor(indexOrName: number | string) {
        super(ThreePhenology.NAMES, indexOrName);
    }

    static fromIndex(index: number | string): ThreePhenology {
        return new ThreePhenology(ThreePhenology.numeric(index, 'three phenology index'));
    }

    static fromName(name: string): ThreePhenology {
        return new ThreePhenology(name);
    }

    next(n: number): ThreePhenology {
        return ThreePhenology.fromIndex(this.nextIndex(n));
    }

    getThreePhenology(): ThreePhenology {
        return ThreePhenology.fromIndex(this.index % 3);
    }
}
