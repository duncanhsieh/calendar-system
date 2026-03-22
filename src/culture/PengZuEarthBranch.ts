import { LoopTyme } from "../base/LoopTyme";

export class PengZuEarthBranch extends LoopTyme {
    static NAMES: string[] = ['子不问卜自惹祸殃', '丑不冠带主不还乡', '寅不祭祀神鬼不尝', '卯不穿井水泉不香', '辰不哭泣必主重丧', '巳不远行财物伏藏', '午不苫盖屋主更张', '未不服药毒气入肠', '申不安床鬼祟入房', '酉不会客醉坐颠狂', '戌不吃犬作怪上床', '亥不嫁娶不利新郎'];

    protected constructor(indexOrName: number | string) {
        super(PengZuEarthBranch.NAMES, indexOrName);
    }

    static fromIndex(index: number | string): PengZuEarthBranch {
        return new PengZuEarthBranch(PengZuEarthBranch.numeric(index, 'peng zu earth branch index'));
    }

    static fromName(name: string): PengZuEarthBranch {
        return new PengZuEarthBranch(name);
    }

    next(n: number): PengZuEarthBranch {
        return PengZuEarthBranch.fromIndex(this.nextIndex(n));
    }
}
