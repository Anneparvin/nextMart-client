"use server";

import { revalidateTag } from "next/cache";
import { cookies } from "next/headers";

//  get all brands
export const getAllBrands = async () => {
    try{
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_API}/brand`, {
        next:{
            tags:["BRAND"],
        },
    });
    const data = await res.json();
    return data;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
        return Error(error.message);
    }
};

// create brand
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const createBrand = async (brandData: FormData): Promise<any> => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_API}/brand`, {
        method: "POST",
        body: brandData,
        headers: {
          Authorization: (await cookies()).get("accessToken")!.value,
        },
      });
      revalidateTag("Brands");
      return res.json();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      return Error(error);
    }
  };

//   delete brand
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const deleteBrand = async (brandId: string): Promise<any> => {
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_API}/brand/${brandId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: (await cookies()).get("accessToken")!.value,
          },
        }
      );
      revalidateTag("Brands");
      return res.json();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      return Error(error);
    }
  };