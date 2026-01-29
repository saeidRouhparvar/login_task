import { Apple } from "./icons-components/apple";
import { Arrow } from "./icons-components/arrow";
import { Linkedin } from "./icons-components/linkedin";
import { Moon } from "./icons-components/moon";
import { Sun } from "./icons-components/sun";
import { X } from "./icons-components/x";

const icons = {
  sun: Sun,
  moon: Moon,
  linkedin: Linkedin,
  arrow: Arrow,
  X:X,
  apple:Apple
};

export default icons;
export type IconName = keyof typeof icons;
