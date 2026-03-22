import { LoopTyme } from "../base/LoopTyme";
import { LunarMonth } from "../lunar/LunarMonth";

export class FetusMonth extends LoopTyme {
    static NAMES: string[] = ['占房床', '占户窗', '占门堂', '占厨灶', '占房床', '占床仓', '占碓磨', '占厕户', '占门房', '占房床', '占灶炉', '占房床'];

    protected constructor(indexOrName: number | string) {
        super(FetusMonth.NAMES, indexOrName);
    }

    static fromLunarMonth(lunarMonth: LunarMonth): FetusMonth | null {
        return lunarMonth.isLeap() ? null : new FetusMonth(lunarMonth.getMonth() - 1);
    }

    next(n: number): FetusMonth {
        return new FetusMonth(this.nextIndex(n));
    }
}
