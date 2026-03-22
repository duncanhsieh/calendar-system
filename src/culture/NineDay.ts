import { AbstractCultureDay } from "../base/AbstractCultureDay";
import { Nine } from "./Nine";

export class NineDay extends AbstractCultureDay {
    constructor(nine: Nine, dayIndex: number) {
        super(nine, dayIndex);
    }

    getNine(): Nine {
        return this.culture as Nine;
    }
}
