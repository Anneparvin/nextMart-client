"use client";
import React, { useState } from 'react';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
  } from "@/components/ui/form"
  import { Input } from "@/components/ui/input"
import Logo from '@/app/assets/svgs/Logo';
import { FieldValues, SubmitHandler, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { loginSchema } from './loginValidation';
import { loginUser, reCaptchaTokenVerification  } from '@/services/AuthServices';
import ReCAPTCHA from 'react-google-recaptcha';
import { useSearchParams } from 'next/navigation';
import { useRouter } from 'next/navigation';
import { useUser } from '@/context/UserContext';


export default function LoginForm () {
  const form = useForm({
    resolver: zodResolver(loginSchema),
  });

  const { setIsLoading } = useUser();

  const [reCaptchaStatus, setReCaptchaStatus] = useState(false);

  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirectPath");
  const router = useRouter();

    const {formState:{isSubmitting},} = form;



    const handleReCAPCHA = async(value:string | null) => {
      try{
        const res = await reCaptchaTokenVerification(value!);
        setIsLoading(true);
        console.log("REsponse",res);
        if(res?.success){
          setReCaptchaStatus(true);
        }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } catch(err: any) {
        console.error(err)
      }
    }

    console.log(reCaptchaStatus);


    const onSubmit:SubmitHandler<FieldValues> = async(data) => {
      try{
        const res = await loginUser(data);
        console.log(res);
        if(res?.success){
          toast.success(res?.message);
          if(redirect){
            router.push(redirect);
          }else{
            router.push("/profile");
          }
        } else{
          toast.error(res?.message);
        }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } catch(err:any){
        console.error(err)
      }
    }
    return (
        <div className="border-2 border-gray-300 rounded-xl flex-grow max-w-md w-full p-5">
             <div className="flex items-center space-x-4 ">
        <Logo />
        <div>
          <h1 className="text-xl font-semibold">Login</h1>
          <p className="font-extralight text-sm text-gray-600">
            Join us today and start your journey!
          </p>
        </div>
      </div>
        <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
         
         <FormField
  control={form.control}
  name="email"
  render={({ field }) => (
    <FormItem>
      <FormLabel>Email</FormLabel>
      <FormControl>
        <Input {...field} value={field.value || ""}/>
      </FormControl>
      <FormMessage />
    </FormItem>
  )}
/>  
         <FormField
  control={form.control}
  name="password"
  render={({ field }) => (
    <FormItem>
      <FormLabel>password</FormLabel>
      <FormControl>
        <Input type='password' {...field} value={field.value || ""}/>
      </FormControl>
      <FormMessage />
    </FormItem>
  )}
/>  

<div className="flex mt-3 w-full">
<ReCAPTCHA 
sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_CLIENT_KEY || ''}
onChange={handleReCAPCHA}
className="mx-auto"/>
 
</div>
<Button 
 disabled={reCaptchaStatus? false: true}
type='submit'
className={`mt-5 w-full p-2 ${reCaptchaStatus ? 'bg-green-500' : 'bg-gray-400 cursor-not-allowed'}`}
      >
{isSubmitting? "Logging...":"Login"}
</Button>
         </form>
        </Form>
        <p className="text-sm text-gray-600 text-center my-3">
          Do not have an account?
          <Link href="/register" className="text-primary">Register</Link>
        </p>
        </div>
    );
};

