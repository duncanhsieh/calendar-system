import { AbstractTyme } from "../base/AbstractTyme";
import { ChildLimit } from "./ChildLimit";
import { Fortune } from "./Fortune";
import { LunarYear } from "../lunar/LunarYear";
import { SixtyCycle } from "../sixtyCycle/SixtyCycle";
import { SixtyCycleYear } from "../sixtyCycle/SixtyCycleYear";
import { I18n } from "../base/I18n";

export class DecadeFortune extends AbstractTyme {
    protected childLimit: ChildLimit;
    protected index: number;

    protected constructor(childLimit: ChildLimit, index: number) {
        super();
        this.childLimit = childLimit;
        this.index = index;
    }

    static fromChildLimit(childLimit: ChildLimit, index: number): DecadeFortune {
        return new DecadeFortune(childLimit, index);
    }

    getStartAge(): number {
        return this.childLimit.getEndSixtyCycleYear().getYear() - this.childLimit.getStartSixtyCycleYear().getYear() + 1 + this.index * 10;
    }

    getEndAge(): number {
        return this.getStartAge() + 9;
    }

    /** @deprecated */
    getStartLunarYear(): LunarYear {
        return this.childLimit.getEndLunarYear().next(this.index * 10);
    }

    /** @deprecated */
    getEndLunarYear(): LunarYear {
        return this.getStartLunarYear().next(9);
    }

    getStartSixtyCycleYear(): SixtyCycleYear {
        return this.childLimit.getEndSixtyCycleYear().next(this.index * 10);
    }

    getEndSixtyCycleYear(): SixtyCycleYear {
        return this.getStartSixtyCycleYear().next(9);
    }

    getSixtyCycle(): SixtyCycle {
        return this.childLimit.getEightChar().getMonth().next(this.childLimit.isForward() ? this.index + 1 : -this.index - 1);
    }

    getName(): string {
        return I18n.getMessage(this.getSixtyCycle().getName());
    }

    next(n: number): DecadeFortune {
        return DecadeFortune.fromChildLimit(this.childLimit, this.index + n);
    }

    getStartFortune(): Fortune {
        return Fortune.fromChildLimit(this.childLimit, this.index * 10);
    }
}
