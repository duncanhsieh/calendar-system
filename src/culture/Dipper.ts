import { LoopTyme } from "../base/LoopTyme";

export class Dipper extends LoopTyme {
    static NAMES: string[] = ['天枢', '天璇', '天玑', '天权', '玉衡', '开阳', '摇光', '洞明', '隐元'];

    protected constructor(indexOrName: number | string) {
        super(Dipper.NAMES, indexOrName);
    }

    static fromIndex(index: number | string): Dipper {
        return new Dipper(Dipper.numeric(index, 'dipper index'));
    }

    static fromName(name: string): Dipper {
        return new Dipper(name);
    }

    next(n: number): Dipper {
        return Dipper.fromIndex(this.nextIndex(n));
    }
}
