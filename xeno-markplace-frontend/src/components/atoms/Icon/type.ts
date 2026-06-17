import React from "react";

export type IconType = "detail" | "lock" | "pencil"


export interface Props extends React.HTMLAttributes<HTMLObjectElement> {
  type: IconType;

}
