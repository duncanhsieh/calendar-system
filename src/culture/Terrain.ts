import { LoopTyme } from "../base/LoopTyme";

export class Terrain extends LoopTyme {
    static NAMES: string[] = ['长生', '沐浴', '冠带', '临官', '帝旺', '衰', '病', '死', '墓', '绝', '胎', '养'];

    protected constructor(indexOrName: number | string) {
        super(Terrain.NAMES, indexOrName);
    }

    static fromIndex(index: number | string): Terrain {
        return new Terrain(Terrain.numeric(index, 'terrain index'));
    }

    static fromName(name: string): Terrain {
        return new Terrain(name);
    }

    next(n: number): Terrain {
        return Terrain.fromIndex(this.nextIndex(n));
    }
}
