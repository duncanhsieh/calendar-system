import { LoopTyme } from "../base/LoopTyme";

export class PengZuHeavenStem extends LoopTyme {
    static NAMES: string[] = ['甲不开仓财物耗散', '乙不栽植千株不长', '丙不修灶必见灾殃', '丁不剃头头必生疮', '戊不受田田主不祥', '己不破券二比并亡', '庚不经络织机虚张', '辛不合酱主人不尝', '壬不泱水更难提防', '癸不词讼理弱敌强'];

    protected constructor(indexOrName: number | string) {
        super(PengZuHeavenStem.NAMES, indexOrName);
    }

    static fromIndex(index: number | string): PengZuHeavenStem {
        return new PengZuHeavenStem(PengZuHeavenStem.numeric(index, 'peng zu heaven stem index'));
    }

    static fromName(name: string): PengZuHeavenStem {
        return new PengZuHeavenStem(name);
    }

    next(n: number): PengZuHeavenStem {
        return PengZuHeavenStem.fromIndex(this.nextIndex(n));
    }
}
