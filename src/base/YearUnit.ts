import { AbstractTyme } from "./AbstractTyme";

export abstract class YearUnit extends AbstractTyme {
    protected year: number;

    protected constructor(year: number) {
        super();
        this.year = year;
    }

    getYear(): number {
        return this.year;
    }
}
