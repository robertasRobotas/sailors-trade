import type { ComponentType } from "react";
import type { WidgetProps } from "./kit";

import Balloon from "./Balloon";
import Barbell from "./Barbell";
import Boss from "./Boss";
import Candy from "./Candy";
import Capsule from "./Capsule";
import Cat from "./Cat";
import Chest from "./Chest";
import Crowd from "./Crowd";
import Dog from "./Dog";
import DogRun from "./DogRun";
import Espresso from "./Espresso";
import Fireworks from "./Fireworks";
import Gem from "./Gem";
import Hoops from "./Hoops";
import House from "./House";
import Latte from "./Latte";
import Marble from "./Marble";
import Mirror from "./Mirror";
import Perfume from "./Perfume";
import Piano from "./Piano";
import Pills from "./Pills";
import Pizza from "./Pizza";
import Popcorn from "./Popcorn";
import Roast from "./Roast";
import Robot from "./Robot";
import Shirt from "./Shirt";
import Stamp from "./Stamp";
import Stepper from "./Stepper";
import Striker from "./Striker";
import XP from "./XP";

export const widgets = {
  Balloon, Barbell, Boss, Candy, Capsule, Cat, Chest, Crowd, Dog, DogRun, Espresso, Fireworks, Gem, Hoops,
  House, Latte, Marble, Mirror, Perfume, Piano, Pills, Pizza, Popcorn, Roast, Robot, Shirt, Stamp, Stepper,
  Striker, XP,
} satisfies Record<string, ComponentType<WidgetProps>>;

export type WidgetName = keyof typeof widgets;
