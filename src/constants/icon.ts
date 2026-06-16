import { FaRegEyeSlash } from "react-icons/fa";
import { FaRegEye } from "react-icons/fa";
import { IoMdNotificationsOutline } from "react-icons/io";
import { FaLongArrowAltRight } from "react-icons/fa";


export const iconsMap = {
  eye: FaRegEye,
  closeEye: FaRegEyeSlash,
  notification: IoMdNotificationsOutline,
  arrowRight: FaLongArrowAltRight,
} as const;
