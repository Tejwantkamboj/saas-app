import fs from 'node:fs/promises';
import path from 'node:path';
import handlebars from 'handlebars';

export const renderTemplate = async (templatePath, context = {}) => {
  const source = await fs.readFile(path.resolve(templatePath), 'utf8');
  return handlebars.compile(source)(context);
};

