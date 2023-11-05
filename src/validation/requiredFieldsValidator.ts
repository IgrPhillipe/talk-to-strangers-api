import { MissingFieldsException } from 'src/exceptions';

export const requiredFieldsValidator = (fields: Record<string, any>) => {
  const basicFields = ['', null, undefined];

  const fieldsForTest = Object.entries(fields);

  const missingFields = fieldsForTest.filter((field) => {
    const [, value] = field;
    return basicFields.includes(value);
  });

  const missingKeys = missingFields.map(([key]) => key);

  if (missingKeys.length > 0) {
    throw new MissingFieldsException(
      `Missing fields: ${missingKeys.join(', ')}`,
    );
  }
};
