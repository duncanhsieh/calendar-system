import { LoopTyme } from "../base/LoopTyme";

export class Sound extends LoopTyme {
    static NAMES: string[] = ['海中金', '炉中火', '大林木', '路旁土', '剑锋金', '山头火', '涧下水', '城头土', '白蜡金', '杨柳木', '泉中水', '屋上土', '霹雳火', '松柏木', '长流水', '沙中金', '山下火', '平地木', '壁上土', '金箔金', '覆灯火', '天河水', '大驿土', '钗钏金', '桑柘木', '大溪水', '沙中土', '天上火', '石榴木', '大海水'];

    protected constructor(indexOrName: number | string) {
        super(Sound.NAMES, indexOrName);
    }

    static fromIndex(index: number | string): Sound {
        return new Sound(Sound.numeric(index, 'sound index'));
    }

    static fromName(name: string): Sound {
        return new Sound(name);
    }

    next(n: number): Sound {
        return Sound.fromIndex(this.nextIndex(n));
    }
}
