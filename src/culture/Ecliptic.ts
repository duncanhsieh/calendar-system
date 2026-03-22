import { LoopTyme } from "../base/LoopTyme";
import { Luck } from "./Luck";

export class Ecliptic extends LoopTyme {
    static NAMES: string[] = ['黄道', '黑道'];

    protected constructor(indexOrName: number | string) {
        super(Ecliptic.NAMES, indexOrName);
    }

    static fromIndex(index: number | string): Ecliptic {
        return new Ecliptic(Ecliptic.numeric(index, 'ecliptic index'));
    }

    static fromName(name: string): Ecliptic {
        return new Ecliptic(name);
    }

    next(n: number): Ecliptic {
        return Ecliptic.fromIndex(this.nextIndex(n));
    }

    getLuck(): Luck {
        return Luck.fromIndex(this.index);
    }
}
