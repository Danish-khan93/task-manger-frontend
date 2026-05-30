import type { FC } from "react";
import { iconsMap } from "../constants/icon";

type Props = {
  iconName: keyof typeof iconsMap;
};

const CustomIcon: FC<Props> = (props) => {
  const { iconName } = props;
  const Icon = iconsMap[iconName];

  return <Icon />;
};

export default CustomIcon;
