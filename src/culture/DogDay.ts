import { AbstractCultureDay } from "../base/AbstractCultureDay";
import { Dog } from "./Dog";

export class DogDay extends AbstractCultureDay {
    constructor(dog: Dog, dayIndex: number) {
        super(dog, dayIndex);
    }

    getDog(): Dog {
        return this.culture as Dog;
    }
}
