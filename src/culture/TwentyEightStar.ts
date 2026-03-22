import { Animal } from "./Animal";
import { Land } from "./Land";
import { LoopTyme } from "../base/LoopTyme";
import { Luck } from "./Luck";
import { SevenStar } from "./SevenStar";
import { Zone } from "./Zone";

export class TwentyEightStar extends LoopTyme {
    static NAMES: string[] = ['角', '亢', '氐', '房', '心', '尾', '箕', '斗', '牛', '女', '虚', '危', '室', '壁', '奎', '娄', '胃', '昴', '毕', '觜', '参', '井', '鬼', '柳', '星', '张', '翼', '轸'];

    protected constructor(indexOrName: number | string) {
        super(TwentyEightStar.NAMES, indexOrName);
    }

    static fromIndex(index: number | string): TwentyEightStar {
        return new TwentyEightStar(TwentyEightStar.numeric(index, 'twenty eight star index'));
    }

    static fromName(name: string): TwentyEightStar {
        return new TwentyEightStar(name);
    }

    next(n: number): TwentyEightStar {
        return TwentyEightStar.fromIndex(this.nextIndex(n));
    }

    getSevenStar(): SevenStar {
        return SevenStar.fromIndex(this.index % 7 + 4);
    }

    getLand(): Land {
        return Land.fromIndex([4, 4, 4, 2, 2, 2, 7, 7, 7, 0, 0, 0, 0, 5, 5, 5, 6, 6, 6, 1, 1, 1, 8, 8, 8, 3, 3, 3][this.index]);
    }

    getZone(): Zone {
        return Zone.fromIndex(~~(this.index / 7));
    }

    getAnimal(): Animal {
        return Animal.fromIndex(this.index);
    }

    getLuck(): Luck {
        return Luck.fromIndex([0, 1, 1, 0, 1, 0, 0, 0, 1, 1, 1, 1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 1, 1, 0, 1, 0][this.index]);
    }
}
