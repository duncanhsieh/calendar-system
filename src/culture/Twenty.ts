import { LoopTyme } from "../base/LoopTyme";
import { Sixty } from "./Sixty";

export class Twenty extends LoopTyme {
    static NAMES: string[] = ['一运', '二运', '三运', '四运', '五运', '六运', '七运', '八运', '九运'];

    protected constructor(indexOrName: number | string) {
        super(Twenty.NAMES, indexOrName);
    }

    static fromIndex(index: number | string): Twenty {
        return new Twenty(Twenty.numeric(index, 'twenty index'));
    }

    static fromName(name: string): Twenty {
        return new Twenty(name);
    }

    next(n: number): Twenty {
        return Twenty.fromIndex(this.nextIndex(n));
    }

    getSixty(): Sixty {
        return Sixty.fromIndex(~~(this.index / 3));
    }
}
