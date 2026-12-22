import type { Commands } from "./assets/CommandTypes";

const commands: Commands = {
  add_core: {
    displayName: {
      zh_CH: "添加核心",
      zh_TW: "新增核心",
      en: "Add Core"
    },
    description: {
      zh_CH: "将指定省份添加为指定国家的核心省份。",
      zh_TW: "將指定省份新增為指定國家的核心省份。",
      en: "Add the specified province as a core province of the specified country."
    },
    fields: [
      {
        id: "province_id",
        type: "string",
        displayName: {
          zh_CH: "省份ID",
          zh_TW: "省份ID",
          en: "Province ID"
        }
      }
    ],
    command: "add_core {province_id}"
  }
}

export default commands;