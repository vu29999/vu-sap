import clsx from "clsx";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

const Container = ({ children, className }: ContainerProps) => {
  return (
    <div className={clsx("mx-auto w-full", className)}>
      <div className="w-full  ">
        {children}
      </div>
    </div>
  );
};

export default Container;

// z-[1000] fixed top-0 block box-border w-[calc(100%-248px)]
