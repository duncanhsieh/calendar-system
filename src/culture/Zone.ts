import { Beast } from "./Beast";
import { Direction } from "./Direction";
import { LoopTyme } from "../base/LoopTyme";

export class Zone extends LoopTyme {
    static NAMES: string[] = ['东', '北', '西', '南'];

    protected constructor(indexOrName: number | string) {
        super(Zone.NAMES, indexOrName);
    }

    static fromIndex(index: number | string): Zone {
        return new Zone(Zone.numeric(index, 'zone index'));
    }

    static fromName(name: string): Zone {
        return new Zone(name);
    }

    next(n: number): Zone {
        return Zone.fromIndex(this.nextIndex(n));
    }

    getDirection(): Direction {
        return Direction.fromName(this.getName());
    }

    getBeast(): Beast {
        return Beast.fromIndex(this.getIndex());
    }
}
