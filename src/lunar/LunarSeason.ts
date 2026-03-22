import { LoopTyme } from "../base/LoopTyme";

export class LunarSeason extends LoopTyme {
    static NAMES: string[] = ['孟春', '仲春', '季春', '孟夏', '仲夏', '季夏', '孟秋', '仲秋', '季秋', '孟冬', '仲冬', '季冬'];

    protected constructor(indexOrName: number | string) {
        super(LunarSeason.NAMES, indexOrName);
    }

    static fromIndex(index: number | string): LunarSeason {
        return new LunarSeason(LunarSeason.numeric(index, 'lunar season index'));
    }

    static fromName(name: string): LunarSeason {
        return new LunarSeason(name);
    }

    next(n: number): LunarSeason {
        return LunarSeason.fromIndex(this.nextIndex(n));
    }
}
