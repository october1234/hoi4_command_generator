import type { Language } from "./assets/CommandTypes";
import commands from "./CommandsDatabase";

type CommandEditorProps = {
  selectedCommandId: string;
  selectedLanguage: Language;
};

export default function CommandView({
  selectedCommandId,
  selectedLanguage,
}: CommandEditorProps) {
  if (!selectedCommandId) {
    return <div>Please select a command.</div>;
  }

  const selectedCommand = commands[selectedCommandId];

  return (
    <div>
      <div>{selectedCommandId}</div>
      <div>{selectedCommand?.displayName[selectedLanguage]}</div>
      <div>{selectedCommand?.description[selectedLanguage]}</div>
    </div>
  );
}
