import { LoopTyme } from "../base/LoopTyme";
import { Week } from "./Week";

export class SevenStar extends LoopTyme {
    static NAMES: string[] = ['日', '月', '火', '水', '木', '金', '土'];

    protected constructor(indexOrName: number | string) {
        super(SevenStar.NAMES, indexOrName);
    }

    static fromIndex(index: number | string): SevenStar {
        return new SevenStar(SevenStar.numeric(index, 'seven star index'));
    }

    static fromName(name: string): SevenStar {
        return new SevenStar(name);
    }

    next(n: number): SevenStar {
        return SevenStar.fromIndex(this.nextIndex(n));
    }

    getWeek(): Week {
        return Week.fromIndex(this.index);
    }
}
