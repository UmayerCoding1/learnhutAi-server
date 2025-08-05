import mongoosePaginate from "mongoose-paginate-v2";

export const paginationPlugin = (schema: any) => {
  schema.plugin(mongoosePaginate);
};
