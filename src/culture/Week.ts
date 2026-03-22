import { LoopTyme } from "../base/LoopTyme";
import { SevenStar } from "./SevenStar";

export class Week extends LoopTyme {
    static NAMES: string[] = ['日', '一', '二', '三', '四', '五', '六'];

    protected constructor(indexOrName: number | string) {
        super(Week.NAMES, indexOrName);
    }

    static fromIndex(index: number | string): Week {
        return new Week(Week.numeric(index, 'week index'));
    }

    static fromName(name: string): Week {
        return new Week(name);
    }

    next(n: number): Week {
        return Week.fromIndex(this.nextIndex(n));
    }

    getSevenStar(): SevenStar {
        return SevenStar.fromIndex(this.index);
    }
}
