import { LoopTyme } from "../base/LoopTyme";

export class Luck extends LoopTyme {
    static NAMES: string[] = ['吉', '凶'];

    protected constructor(indexOrName: number | string) {
        super(Luck.NAMES, indexOrName);
    }

    static fromIndex(index: number | string): Luck {
        return new Luck(Luck.numeric(index, 'luck index'));
    }

    static fromName(name: string): Luck {
        return new Luck(name);
    }

    next(n: number): Luck {
        return Luck.fromIndex(this.nextIndex(n));
    }
}
