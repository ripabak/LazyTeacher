import { expect, test, describe, it } from 'vitest'
import { QuestionGeneratorUtils } from '../src/generator';

const questionGeneratorUtils = new QuestionGeneratorUtils();

const max_info = 2;
const chunk = "This is a test chunk";
test(`generate ${max_info} information from chunk "${chunk}"`, async () => {
  expect(await questionGeneratorUtils.generateInformation({ chunk: chunk, max_info: max_info }).then((generateInformation) => {	
	console.dir(generateInformation);
	return generateInformation.information_list.length
  })).toBe(max_info);
}, 10000);


const user_prompt = "Brainrot Tiktok";
const max_outline = 2;
test(`generate ${max_outline} outline from criteria "${user_prompt}"`, async () => {
  expect(await questionGeneratorUtils.generateOutline({ user_prompt: user_prompt, max_outline: max_outline }).then((generateInformation) => {	
	console.dir(generateInformation);
	return generateInformation.outline_list.length
  })).toBe(max_outline);
}, 10000);

describe("splitText function", () => {
  describe("Basic splitting", () => {
    it("should split text correctly with chunkSize 5 and chunkOverlap 2", async () => {
      const options = {
        text: "Neovim is awesome!",
        chunk_size: 5,
        chunk_overlap: 2,
      };

      const result = await questionGeneratorUtils.splitText(options);
      expect(result).toEqual(["Neovi", "vim", "is", "awes", "esome", "me!"]);
    });
  });

  describe("Edge cases", () => {
    it("should return empty array when input is empty", async () => {
      const options = {
        text: "",
        chunk_size: 5,
        chunk_overlap: 2,
      };

      const result = await questionGeneratorUtils.splitText(options);
      expect(result).toEqual([]);
    });

    it("should return full text if chunkSize is larger than text length", async () => {
      const options = {
        text: "Hello",
        chunk_size: 10,
        chunk_overlap: 3,
      };

      const result = await questionGeneratorUtils.splitText(options);
      expect(result).toEqual(["Hello"]);
    });
  });
});
