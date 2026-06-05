import { GoogleGenAI, Type } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

export async function extractDocumentData(fileBuffer: Buffer, mimeType: string) {
  const base64File = fileBuffer.toString('base64');

  const prompt = `
    Analyze this operational/manufacturing document. It contains a table with MULTIPLE rows of data.
    Extract EVERY POPULATED ROW into the 'rows' array. Ignore completely empty grid rows.
    
    Business Validation & Normalization Rules:
    1. 'shift' is written as Roman numerals (I, II, III). Translate them to standard numbers ('1', '2', '3'). If the translated value is not 1, 2, or 3, set the error field to 'Invalid shift format'.
    2. 'quantityProduced' must be a valid number greater than 0. If missing, set error to 'Empty or invalid quantity'.
    3. 'machineNumber' should follow standard formatting (e.g., MC-730, MC-780). If formatting looks corrupted, flag it.
    4. If any mandatory field is missing completely from a populated row, set its corresponding error string.
  `;

  const rowSchema = {
    type: Type.OBJECT,
    properties: {
      date: { type: Type.OBJECT, properties: { value: { type: Type.STRING }, confidence: { type: Type.INTEGER }, error: { type: Type.STRING, nullable: true } } },
      shift: { type: Type.OBJECT, properties: { value: { type: Type.STRING }, confidence: { type: Type.INTEGER }, error: { type: Type.STRING, nullable: true } } },
      employeeNumber: { type: Type.OBJECT, properties: { value: { type: Type.STRING }, confidence: { type: Type.INTEGER }, error: { type: Type.STRING, nullable: true } } },
      operationCode: { type: Type.OBJECT, properties: { value: { type: Type.STRING }, confidence: { type: Type.INTEGER }, error: { type: Type.STRING, nullable: true } } },
      machineNumber: { type: Type.OBJECT, properties: { value: { type: Type.STRING }, confidence: { type: Type.INTEGER }, error: { type: Type.STRING, nullable: true } } },
      workOrderNumber: { type: Type.OBJECT, properties: { value: { type: Type.STRING }, confidence: { type: Type.INTEGER }, error: { type: Type.STRING, nullable: true } } },
      quantityProduced: { type: Type.OBJECT, properties: { value: { type: Type.INTEGER, nullable: true }, confidence: { type: Type.INTEGER }, error: { type: Type.STRING, nullable: true } } },
      timeTaken: { type: Type.OBJECT, properties: { value: { type: Type.STRING }, confidence: { type: Type.INTEGER }, error: { type: Type.STRING, nullable: true } } }
    }
  };

  const response = await ai.models.generateContent({
    model: 'gemini-3.5-flash',
    contents: [
      { inlineData: { mimeType: mimeType, data: base64File } },
      prompt
    ],
    config: {
      responseMimeType: 'application/json',
      // We now wrap the array inside a parent object. This forces the AI to map all rows.
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          rows: {
            type: Type.ARRAY,
            items: rowSchema,
            description: "An array of all populated rows found in the document."
          }
        }
      }
    }
  });

  if (!response.text) {
    throw new Error('AI response did not include text output');
  }
  
  return JSON.parse(response.text);

}