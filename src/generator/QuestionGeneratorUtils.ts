import { InformationList, OutlineList } from "../schemaTypes";

class QuestionGeneratorUtils {
  information_system_prompt: string;
  outline_system_prompt: string;

  constructor(information_system_prompt: string, outline_system_prompt: string) {
	this.information_system_prompt = information_system_prompt;
	this.outline_system_prompt = outline_system_prompt;
  }

  async generateInformation(): Promise<InformationList> {
	return { information_list: [] };
  }

  async generateOutline(): Promise<OutlineList> {
	return { outline_list: [] };
  };

  async splitText(): Promise<string[]> {
	return [];
  };

  loadPdf(path: string): void {};
}
