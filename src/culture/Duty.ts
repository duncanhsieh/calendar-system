import { LoopTyme } from "../base/LoopTyme";

export class Duty extends LoopTyme {
    static NAMES: string[] = ['建', '除', '满', '平', '定', '执', '破', '危', '成', '收', '开', '闭'];

    protected constructor(indexOrName: number | string) {
        super(Duty.NAMES, indexOrName);
    }

    static fromIndex(index: number | string): Duty {
        return new Duty(Duty.numeric(index, 'duty index'));
    }

    static fromName(name: string): Duty {
        return new Duty(name);
    }

    next(n: number): Duty {
        return Duty.fromIndex(this.nextIndex(n));
    }
}
