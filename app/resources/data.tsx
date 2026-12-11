import { Database, ExpressJs } from "@boxicons/react";
import {
  DartOriginalIcon,
  ExpressOriginalIcon,
  FlutterOriginalIcon,
  MongodbOriginalIcon,
  NextjsOriginalIcon,
  NodejsOriginalIcon,
  ReactOriginalIcon,
  SassOriginalIcon,
  TailwindcssOriginalIcon,
  TypescriptOriginalIcon,
} from "@devicon/react";
import { ReactNode } from "react";

export enum Category {
  all,
  web,
  mobile,
}

export type ProjectObject = {
  title: string;
  titleImageTone: "light" | "dark";
  description: string;
  githubHref: string;
  demoHref?: string;
  tags: string[];
  tagsIcons: ReactNode[];
  imgPath: string;
  imagePosition?: "left" | "center";
  category: Category;
};

export const projectsDatabase = [
  {
    title: "Aplikacja fitness",
    titleImageTone: "light",
    description:
      "Mobilna aplikacja stworzona we Flutterze do planowania treningów, rejestrowania serii oraz śledzenia postępów siłowych z lokalnym zapisem danych w bazie Hive.",
    githubHref: "https://github.com/M0lej/flutter_fitness_app",
    demoHref: "https://molejfitnessapp.netlify.app/",
    imgPath: "/webp/fitness_app.webp",
    tags: ["Flutter", "Dart", "Hive"],
    tagsIcons: [
      <FlutterOriginalIcon size={24} />,
      <DartOriginalIcon size={24} />,
      <Database height={24} width={24} />,
    ],
    category: Category.mobile,
  },
  {
    title: "Aplikacja Pogodowa",
    titleImageTone: "light",
    description:
      "Mobilna aplikacja pogodowa we Flutterze prezentująca aktualne warunki, prognozę godzinową i 7-dniową.",
    githubHref: "https://github.com/M0lej/flutter_weather_app",
    demoHref: "https://molejweatherapp.netlify.app/",
    imgPath: "/webp/weather_app.webp",
    tags: ["Flutter", "Dart", "Hive"],
    tagsIcons: [
      <FlutterOriginalIcon size={24} />,
      <DartOriginalIcon size={24} />,
      <Database height={24} width={24} />,
    ],
    category: Category.mobile,
  },
  {
    title: "Ewaluator lekcji",
    titleImageTone: "light",
    description:
      "Aplikacja webowa full-stack umożliwiająca nauczycielom zbieranie szybkiego feedbacku w czasie rzeczywistym i weryfikację zrozumienia materiału przez uczniów podczas zajęć.",
    githubHref: "https://github.com/M0lej/ewaluator_lekcji/",
    demoHref: "https://ewaluator-lekcji.netlify.app/",
    imgPath: "/webp/ewaluator.webp",
    tags: ["Next.js", "Typescript", "MongoDB", "Tailwindcss"],
    tagsIcons: [
      <NextjsOriginalIcon size={24} />,
      <TypescriptOriginalIcon size={24} />,
      <MongodbOriginalIcon height={24} width={24} />,
      <TailwindcssOriginalIcon height={24} width={24} />,
    ],
    category: Category.web,
  },
  {
    title: "Komunikator",
    titleImageTone: "light",
    description:
      "Komunikator internetowy czasu rzeczywistego oferujący czaty w pokojach, powiadomienia o pisaniu wiadomości, statusy aktywności oraz obsługę awatarów użytkowników.",
    githubHref: "https://github.com/M0lej/communicator",
    demoHref: "https://communicator-molej.vercel.app",
    imgPath: "/webp/communicator.webp",
    imagePosition: "left",
    tags: [
      "React",
      "Typescript",
      "MongoDB",
      "Tailwindcss",
      "Express.js",
      "Node.js",
    ],
    tagsIcons: [
      <ReactOriginalIcon size={24} />,
      <TypescriptOriginalIcon size={24} />,
      <MongodbOriginalIcon height={24} width={24} />,
      <TailwindcssOriginalIcon height={24} width={24} />,
      <ExpressJs height={24} width={24} />,
      <NodejsOriginalIcon size={24} />,
    ],
    category: Category.web,
  },
  {
    title: "Kalkulator",
    titleImageTone: "dark",
    description:
      "Responsywna aplikacja kalkulatora z podstawowymi działaniami arytmetycznymi, obsługą klawiatury, animacjami i komunikatem błędu przy nieprawidłowych obliczeniach.",
    githubHref: "https://github.com/M0lej/react-calculator",
    demoHref: "https://react-calculator-molej.vercel.app/",
    imgPath: "/webp/calculator.webp",
    tags: ["React", "TypeScript", "Sass"],
    tagsIcons: [
      <ReactOriginalIcon key="react" size={24} />,
      <TypescriptOriginalIcon key="typescript" size={24} />,
      <SassOriginalIcon key="sass" size={24} />,
    ],
    category: Category.web,
  },
] as ProjectObject[];
