import { expect, test, describe, it } from 'vitest'
import { QuestionGeneratorUtils } from '../../src/generator';

const questionGeneratorUtils = new QuestionGeneratorUtils();

const max_info = 2;
const outline = "AI Agent for replacing human";
test(`generate ${max_info} information from outline "${outline}"`, async () => {
  expect(await questionGeneratorUtils.generateInformation({ outline: outline, max_info: max_info }).then((generateInformation) => {	
	console.dir(generateInformation);
	return generateInformation.information_list.length
  })).toBe(max_info);
}, 10000);

const chunk = "An AI agent is a software program designed to interact with its environment, collect data, and use that data to perform tasks autonomously to achieve specific goals set by humans. These agents can make rational decisions based on their perceptions and data to produce optimal performance and results";
test(`extract ${max_info} information from chunk "${chunk}"`, async () => {
  expect(await questionGeneratorUtils.extractInformation({ chunk: chunk, max_info: max_info }).then((extractInformation) => {	
	console.dir(extractInformation);
	return extractInformation.information_list.length
  })).toBe(max_info);
}, 10000);

const user_prompt = "Brainrot Tiktok";
const max_outline = 2;
test(`generate ${max_outline} outline from criteria "${user_prompt}"`, async () => {
  expect(await questionGeneratorUtils.generateOutline({ user_prompt: user_prompt, max_outline: max_outline }).then((generateOutline) => {	
	console.dir(generateOutline);
	return generateOutline.outline_list.length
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
const max_question = 2;

test(`generate essay from information "${chunk}"`, async () => {
  expect(await questionGeneratorUtils.generateEssay(
	{ 
	  information: chunk,
	  max_question: max_question
	}).then((generateEssay) => {	
	  console.dir(generateEssay);
	  return generateEssay.question_answer_list.length
	})).toBe(2);
}, 10000);

test(`generate multiple choice from information "${chunk}"`, async () => {
	expect(await questionGeneratorUtils.generateMultipleChoice(
	{ 
	  information: chunk,
	  max_question: max_question
	}).then((generateMultipleChoice) => {	
	  console.dir(generateMultipleChoice);
	  return generateMultipleChoice.multiple_choice_list.length
	})).toBe(2);
}, 10000);

test(`generate short answer from information "${chunk}"`, async () => {
	expect(await questionGeneratorUtils.generateShortAnswer(
	{ 
	  information: chunk,
	  max_question: max_question
	}).then((generateShortAnswer) => {	
	  console.dir(generateShortAnswer);
	  return generateShortAnswer.question_answer_list.length
	})).toBe(2);
}, 10000);
