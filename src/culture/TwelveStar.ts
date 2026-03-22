import { Ecliptic } from "./Ecliptic";
import { LoopTyme } from "../base/LoopTyme";

export class TwelveStar extends LoopTyme {
    static NAMES: string[] = ['青龙', '明堂', '天刑', '朱雀', '金匮', '天德', '白虎', '玉堂', '天牢', '玄武', '司命', '勾陈'];

    protected constructor(indexOrName: number | string) {
        super(TwelveStar.NAMES, indexOrName);
    }

    static fromIndex(index: number | string): TwelveStar {
        return new TwelveStar(TwelveStar.numeric(index, 'twelve star index'));
    }

    static fromName(name: string): TwelveStar {
        return new TwelveStar(name);
    }

    next(n: number): TwelveStar {
        return TwelveStar.fromIndex(this.nextIndex(n));
    }

    getEcliptic(): Ecliptic {
        return Ecliptic.fromIndex([0, 0, 1, 1, 0, 0, 1, 0, 1, 1, 0, 1][this.index]);
    }
}
