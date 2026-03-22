import { LoopTyme } from "../base/LoopTyme";

export class Constellation extends LoopTyme {
    static NAMES: string[] = ['白羊', '金牛', '双子', '巨蟹', '狮子', '处女', '天秤', '天蝎', '射手', '摩羯', '水瓶', '双鱼'];

    protected constructor(indexOrName: number | string) {
        super(Constellation.NAMES, indexOrName);
    }

    static fromIndex(index: number | string): Constellation {
        return new Constellation(Constellation.numeric(index, 'constellation index'));
    }

    static fromName(name: string): Constellation {
        return new Constellation(name);
    }

    next(n: number): Constellation {
        return Constellation.fromIndex(this.nextIndex(n));
    }
}
