import { LoopTyme } from "../base/LoopTyme";

export class Dog extends LoopTyme {
    static NAMES: string[] = ['初伏', '中伏', '末伏'];

    protected constructor(indexOrName: number | string) {
        super(Dog.NAMES, indexOrName);
    }

    static fromIndex(index: number | string): Dog {
        return new Dog(Dog.numeric(index, 'dog index'));
    }

    static fromName(name: string): Dog {
        return new Dog(name);
    }

    next(n: number): Dog {
        return Dog.fromIndex(this.nextIndex(n));
    }
}
