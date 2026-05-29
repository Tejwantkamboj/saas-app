export const softDeletePlugin = (schema) => {
  schema.add({ isDeleted: { type: Boolean, default: false }, deletedAt: { type: Date, default: null } });
  schema.methods.softDelete = async function softDelete() {
    this.isDeleted = true;
    this.deletedAt = new Date();
    return this.save();
  };
};

