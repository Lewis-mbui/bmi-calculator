import eatingIcon from "../assets/images/icon-eating.svg";
import exerciseIcon from "../assets/images/icon-exercise.svg";
import sleepIcon from "../assets/images/icon-sleep.svg";

interface Tip {
  icon: string;
  title: string;
  text: string;
}

const tips: Tip[] = [
  {
    icon: eatingIcon,
    title: "Healthy eating",
    text: "Healthy eating promotes weight control, disease prevention, better digestion, immunity, mental clarity, and mood.",
  },
  {
    icon: exerciseIcon,
    title: "Regular exercise",
    text: "Exercise improves fitness, aids weight control, elevates mood, and reduces disease risk, fostering wellness and longevity.",
  },
  {
    icon: sleepIcon,
    title: "Adequate sleep",
    text: "Sleep enhances mental clarity, emotional stability, and physical wellness, promoting overall restoration and rejuvenation.",
  },
];

export default tips;
