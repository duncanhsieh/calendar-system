import { AbstractTyme } from "../base/AbstractTyme";
import { ChildLimit } from "./ChildLimit";
import { LunarYear } from "../lunar/LunarYear";
import { SixtyCycle } from "../sixtyCycle/SixtyCycle";
import { SixtyCycleYear } from "../sixtyCycle/SixtyCycleYear";
import { I18n } from "../base/I18n";

export class Fortune extends AbstractTyme {
    protected childLimit: ChildLimit;
    protected index: number;

    protected constructor(childLimit: ChildLimit, index: number) {
        super();
        this.childLimit = childLimit;
        this.index = index;
    }

    static fromChildLimit(childLimit: ChildLimit, index: number): Fortune {
        return new Fortune(childLimit, index);
    }

    getAge(): number {
        return this.childLimit.getEndSixtyCycleYear().getYear() - this.childLimit.getStartSixtyCycleYear().getYear() + 1 + this.index;
    }

    /** @deprecated */
    getLunarYear(): LunarYear {
        return this.childLimit.getEndLunarYear().next(this.index);
    }

    getSixtyCycleYear(): SixtyCycleYear {
        return this.childLimit.getEndSixtyCycleYear().next(this.index);
    }

    getSixtyCycle(): SixtyCycle {
        const n: number = this.getAge();
        return this.childLimit.getEightChar().getHour().next(this.childLimit.isForward() ? n : -n);
    }

    getName(): string {
        return I18n.getMessage(this.getSixtyCycle().getName());
    }

    next(n: number): Fortune {
        return Fortune.fromChildLimit(this.childLimit, this.index + n);
    }
}
