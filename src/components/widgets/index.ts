import type { ComponentType } from "react";
import type { WidgetProps } from "./kit";

import Barbell from "./Barbell";
import Boss from "./Boss";
import Candy from "./Candy";
import Capsule from "./Capsule";
import Cat from "./Cat";
import Chest from "./Chest";
import Dog from "./Dog";
import DogRun from "./DogRun";
import Espresso from "./Espresso";
import Gem from "./Gem";
import Hoops from "./Hoops";
import House from "./House";
import Latte from "./Latte";
import Marble from "./Marble";
import Mirror from "./Mirror";
import Perfume from "./Perfume";
import Pizza from "./Pizza";
import Popcorn from "./Popcorn";
import Roast from "./Roast";
import Robot from "./Robot";
import Shirt from "./Shirt";
import Stamp from "./Stamp";
import Striker from "./Striker";
import XP from "./XP";

export const widgets = {
  Barbell, Boss, Candy, Capsule, Cat, Chest, Dog, DogRun, Espresso, Gem, Hoops, House,
  Latte, Marble, Mirror, Perfume, Pizza, Popcorn, Roast, Robot, Shirt, Stamp, Striker, XP,
} satisfies Record<string, ComponentType<WidgetProps>>;

export type WidgetName = keyof typeof widgets;
