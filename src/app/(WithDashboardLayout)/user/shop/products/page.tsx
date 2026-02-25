/* eslint-disable @typescript-eslint/no-unused-vars */
import ManageProducts from "@/components/modules/shop/product";
import { getAllProducts } from "@/services/product";

const ManageProductsPage = async ({searchParams,}:{
  searchParams:Promise<{page:string}>
}) => {
  // console.log(searchParams);

  const {page} = await searchParams
  const { data, meta } = await getAllProducts(page, "3");
  return (
    <div>
      <ManageProducts products={data} meta={meta}/>
    </div>
  );
};

export default ManageProductsPage;