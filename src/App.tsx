import { useState } from "react";
import commands from "./CommandsDatabase";
import type { Language } from "./assets/CommandTypes";
import CommandView from "./CommandView";

function App() {

  const [language, setLanguage] = useState<Language>("en");  

  const [selectedCommandId, setSelectedCommandId] = useState<string | null>(null);

  return (
    <div>
      <h1>HOI4 Command Generator</h1>
      <select value={language} onChange={(e) => setLanguage(e.target.value as Language)}>
        <option value="zh_CH">简体中文</option>
        <option value="zh_TW">繁體中文</option>
        <option value="en">English</option>
      </select>

      <select value={selectedCommandId || "" as string} onChange={(e) => {
        const command = commands[e.target.value as keyof typeof commands];
        if (command) {
          setSelectedCommandId(e.target.value);
        } else {
          setSelectedCommandId(null);
        }
      }}>
        <option value="">Select a command...</option>
        {Object.entries(commands).map(([key, command]) => (
          <option key={key} value={key}>
            {command.displayName[language]}
          </option>
        ))}
      </select>

      <CommandView selectedCommandId={selectedCommandId || ""} selectedLanguage={language} />
    </div>
  )
}

export default App
