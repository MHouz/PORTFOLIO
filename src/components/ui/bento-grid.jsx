import { cn } from "../../lib/utils";

export const BentoGrid = ({
  className,
  children,
}) => {
  return (
    <div
      className={cn(
        "grid md:auto-rows-[20rem] grid-cols-1 md:grid-cols-3 gap-4 mx-auto ",
        className
      )}
    >
      {children}
    </div>
  );
};

export const BentoGridItem = ({
  className,
  title,
  description,
  header,
  icon,
}) => {
  return (
    <div
      className={cn(
        "row-span-1 rounded-2xl group/bento hover:shadow-xl transition duration-200 bg-secondary p-4 justify-between flex flex-col space-y-4 overflow-hidden border border-gray-200",
        className
      )}
    >
      <div className="flex-1 w-full overflow-hidden rounded-xl bg-gradient-to-br from-neutral-200 to-neutral-100 flex justify-center items-center">
        {header}
      </div>
      <div className="group-hover/bento:translate-x-2 transition duration-200 mt-2">
        {icon}
        <div className="font-heading font-bold text-dark mb-2 text-lg">
          {title}
        </div>
        <div className="font-sans font-normal text-gray-600 text-sm">
          {description}
        </div>
      </div>
    </div>
  );
};
