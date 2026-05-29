export const addPaginationStages = (pipeline, { skip = 0, limit = 20 } = {}) => [
  ...pipeline,
  { $skip: skip },
  { $limit: limit },
];

