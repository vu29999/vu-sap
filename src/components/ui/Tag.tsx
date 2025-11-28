import React from "react";
import clsx from "clsx";

interface TagProps {
  text: string;
  className?: string;
}

const Tag = ({ text, className = "" }: TagProps) => (
  <span
    className={clsx(
      "inline-block bg-primary-surface px-[0.8rem] py-[.4rem] rounded-[0.4rem] font-medium text-sx-p text-primary-main",
      className
    )}
  >
    {text}
  </span>
);

export default Tag;
