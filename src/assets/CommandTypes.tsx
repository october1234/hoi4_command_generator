export type Language = "zh_CH" | "zh_TW" | "en";
export type DisplayedValue = {
  [key in Language]: string;
}

export type CommandField = {
  id: string;
  type: "string" | "number" | "boolean";
  displayName: DisplayedValue;
} | {
  id: string;
  type: "enum";
  displayName: DisplayedValue;
  options: {
    id: string;
    displayName: DisplayedValue;
  }[];
};

export type Command = {
  displayName: DisplayedValue;
  description: DisplayedValue;
  fields: CommandField[];
  command: string;
}

export type Commands = {
  [key: string]: Command;
}