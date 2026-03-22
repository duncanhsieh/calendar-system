import { EarthBranch } from "../sixtyCycle/EarthBranch";
import { LoopTyme } from "../base/LoopTyme";

export class Zodiac extends LoopTyme {
    static NAMES: string[] = ['鼠', '牛', '虎', '兔', '龙', '蛇', '马', '羊', '猴', '鸡', '狗', '猪'];

    protected constructor(indexOrName: number | string) {
        super(Zodiac.NAMES, indexOrName);
    }

    static fromIndex(index: number | string): Zodiac {
        return new Zodiac(Zodiac.numeric(index, 'zodiac index'));
    }

    static fromName(name: string): Zodiac {
        return new Zodiac(name);
    }

    next(n: number): Zodiac {
        return Zodiac.fromIndex(this.nextIndex(n));
    }

    getEarthBranch(): EarthBranch {
        return EarthBranch.fromIndex(this.index);
    }
}
