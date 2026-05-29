import { buildPagination } from '../../helpers/pagination.js';

export const paginatePlugin = (schema) => {
  schema.statics.paginate = async function paginate(filter = {}, options = {}) {
    const { page, limit, skip } = buildPagination(options);
    const sort = options.sortBy ? { [options.sortBy]: options.sortOrder === 'asc' ? 1 : -1 } : { createdAt: -1 };
    const [results, totalResults] = await Promise.all([
      this.find(filter).sort(sort).skip(skip).limit(limit),
      this.countDocuments(filter),
    ]);
    return { results, page, limit, totalResults, totalPages: Math.ceil(totalResults / limit) };
  };
};

