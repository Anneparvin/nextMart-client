"use client";
import React from 'react';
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
import { registrationSchema } from './registerValidation';
import { registerUser } from '@/services/AuthServices';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useUser } from '@/context/UserContext';

export default function RegisterForm () {
  const form = useForm({
    resolver: zodResolver(registrationSchema),
  });

  const { setIsLoading } = useUser();

    const {formState:{isSubmitting},} = form;

    const password = form.watch("password");
    const passwordConfirm = form.watch("passwordConfirm");

    const onSubmit:SubmitHandler<FieldValues> = async(data) => {
      try{
        const res = await registerUser(data);
         setIsLoading(true);
        console.log(res);
        if(res?.success){
          toast.success(res?.message);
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
          <h1 className="text-xl font-semibold">Register</h1>
          <p className="font-extralight text-sm text-gray-600">
            Join us today and start your journey!
          </p>
        </div>
      </div>
        <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
         <FormField
  control={form.control}
  name="name"
  render={({ field }) => (
    <FormItem>
      <FormLabel>Name</FormLabel>
      <FormControl>
        <Input {...field} value={field.value || ""}/>
      </FormControl>
      <FormMessage />
    </FormItem>
  )}
/>  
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
         <FormField
  control={form.control}
  name="passwordConfirm"
  render={({ field }) => (
    <FormItem>
      <FormLabel>Confirm password</FormLabel>
      <FormControl>
        <Input type='password' {...field} value={field.value || ""}/>
      </FormControl>
      {passwordConfirm && password !== passwordConfirm? (
        <FormMessage>Password does not match</FormMessage>
      ): (
        <FormMessage/>
      )}
    </FormItem>
  )}
/> 

<Button 
disabled={!!passwordConfirm && password !== passwordConfirm}
type='submit'
className='mt-5 w-full'>
{isSubmitting? "Registering...":"Register"}
</Button>
         </form>
        </Form>
        <p className="text-sm text-gray-600 text-center my-3">
          Already have an account?
          <Link href="/login" className="text-primary">Login</Link>
        </p>
        </div>
    );
};

