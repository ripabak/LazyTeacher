import { InformationList, OutlineList } from "../schemaTypes";

type GenerationInformationOptions = {
  system_prompt?: string;
  chunks?: string[];
  max_info?: number;
}

type GenerationOutlineOptions = {
  system_prompt?: string;
  max_outline?: number;
}

type SplitTextOptions = {
  text?: string;
  chunk_size?: number;
  chunk_overlap?: number;
}

class QuestionGeneratorUtils {

  async generateInformation(options: GenerationInformationOptions): Promise<InformationList> {
	return { information_list: [] };
  }

  async generateOutline(options: GenerationOutlineOptions): Promise<OutlineList> {
	return { outline_list: [] };
  };

  async splitText(options: SplitTextOptions): Promise<string[]> {
	return [];
  };

  loadPdf(path: string): void {};
}
