import { LoopTyme } from "../base/LoopTyme";

export class FetusHeavenStem extends LoopTyme {
    static NAMES: string[] = ['门', '碓磨', '厨灶', '仓库', '房床'];

    constructor(index: number) {
        super(FetusHeavenStem.NAMES, index);
    }

    next(n: number): FetusHeavenStem {
        return new FetusHeavenStem(this.nextIndex(n));
    }
}
