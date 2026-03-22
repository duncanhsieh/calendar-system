import { LoopTyme } from "../base/LoopTyme";
import { TwentyEightStar } from "./TwentyEightStar";

export class Animal extends LoopTyme {
    static NAMES: string[] = ['蛟', '龙', '貉', '兔', '狐', '虎', '豹', '獬', '牛', '蝠', '鼠', '燕', '猪', '獝', '狼', '狗', '彘', '鸡', '乌', '猴', '猿', '犴', '羊', '獐', '马', '鹿', '蛇', '蚓'];

    protected constructor(indexOrName: number | string) {
        super(Animal.NAMES, indexOrName);
    }

    static fromIndex(index: number | string): Animal {
        return new Animal(Animal.numeric(index, 'animal index'));
    }

    static fromName(name: string): Animal {
        return new Animal(name);
    }

    next(n: number): Animal {
        return Animal.fromIndex(this.nextIndex(n));
    }

    getTwentyEightStar(): TwentyEightStar {
        return TwentyEightStar.fromIndex(this.index);
    }
}
