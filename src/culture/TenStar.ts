import { LoopTyme } from "../base/LoopTyme";

export class TenStar extends LoopTyme {
    static NAMES: string[] = ['比肩', '劫财', '食神', '伤官', '偏财', '正财', '七杀', '正官', '偏印', '正印'];

    protected constructor(indexOrName: number | string) {
        super(TenStar.NAMES, indexOrName);
    }

    static fromIndex(index: number | string): TenStar {
        return new TenStar(TenStar.numeric(index, 'ten star index'));
    }

    static fromName(name: string): TenStar {
        return new TenStar(name);
    }

    next(n: number): TenStar {
        return TenStar.fromIndex(this.nextIndex(n));
    }
}
