import { LoopTyme } from "../base/LoopTyme";

export class PlumRain extends LoopTyme {
    static NAMES: string[] = ['入梅', '出梅'];

    protected constructor(indexOrName: number | string) {
        super(PlumRain.NAMES, indexOrName);
    }

    static fromIndex(index: number | string): PlumRain {
        return new PlumRain(PlumRain.numeric(index, 'plum rain index'));
    }

    static fromName(name: string): PlumRain {
        return new PlumRain(name);
    }

    next(n: number): PlumRain {
        return PlumRain.fromIndex(this.nextIndex(n));
    }
}
