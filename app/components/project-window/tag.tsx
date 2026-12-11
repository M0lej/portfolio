import { ReactNode } from "react";

type props = {
  name: string;
  icon: ReactNode;
};

export default function Tag({ name, icon }: props) {
  return (
    <span
      className="flex items-center justify-center w-6 h-6 [&>svg]:w-6 [&>svg]:h-6"
      title={name}
      aria-label={name}
    >
      {icon}
    </span>
  );
}
