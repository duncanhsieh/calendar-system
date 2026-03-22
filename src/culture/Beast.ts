import { LoopTyme } from "../base/LoopTyme";
import { Zone } from "./Zone";

export class Beast extends LoopTyme {
    static NAMES: string[] = ['青龙', '玄武', '白虎', '朱雀'];

    protected constructor(indexOrName: number | string) {
        super(Beast.NAMES, indexOrName);
    }

    static fromIndex(index: number | string): Beast {
        return new Beast(Beast.numeric(index, 'beast index'));
    }

    static fromName(name: string): Beast {
        return new Beast(name);
    }

    next(n: number): Beast {
        return Beast.fromIndex(this.nextIndex(n));
    }

    getZone(): Zone {
        return Zone.fromIndex(this.index);
    }
}
