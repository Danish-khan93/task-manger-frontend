import type { FC } from "react";

type Props = {
  variant: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span";
children: React.ReactNode;
};

const CustomText: FC<Props> = (props) => {
  const { variant, children } = props;

  return (
    <div>
      {variant === "h1" && <h1 className="h1">{children}</h1>}
      {variant === "h2" && <h2 className="h2">{children}</h2>}
      {variant === "h3" && <h3 className="h3">{children}</h3>}
      {variant === "h4" && <h4 className="h4">{children}</h4>}
      {variant === "h5" && <h5 className="h5">{children}</h5>}
      {variant === "h6" && <h6 className="h6">{children}</h6>}
      {variant === "p" && <p className="p">{children}</p>}
      {variant === "span" && <span className="span">{children}</span>}
    </div>
  );
};

export default CustomText;
