import { LoopTyme } from "../base/LoopTyme";

export class FetusEarthBranch extends LoopTyme {
    static NAMES: string[] = ['碓', '厕', '炉', '门', '栖', '床'];

    constructor(index: number) {
        super(FetusEarthBranch.NAMES, index);
    }

    next(n: number): FetusEarthBranch {
        return new FetusEarthBranch(this.nextIndex(n));
    }
}
