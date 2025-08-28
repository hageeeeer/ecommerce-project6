'use client'
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Label } from '@radix-ui/react-label'
import React from 'react'
import { useForm } from 'react-hook-form'
import { checkoutOnline } from '../_actions/checkoutOnline.action'
import { adressSchemaForm } from '@/schema/adress.schema'
import { adressSchema } from './../../../schema/adress.schema';
import { zodResolver } from '@hookform/resolvers/zod'

export default function ChekOut({cartId}:{cartId:string}) {


    const form = useForm<adressSchemaForm>({
        resolver:zodResolver(adressSchema),
        defaultValues: {
            city: '',
            details: '',
            phone: ''
        }
    })


   async function OnSubmit(data: adressSchemaForm) {
        const res = await   checkoutOnline(cartId,data) 
     
        if(res?.status==='success')
            window.location.href=res?.session?.url
        
    }


    return (
        <>
            <Form {...form}>
                <form className='w-2/3 my-5 mx-auto' onSubmit={form.handleSubmit(OnSubmit)}>

                    <FormField
                        name='city'
                        control={form.control}
                        render={({ field }) => (
                            <FormItem className='my-3'>
                                <Label>city:</Label>
                                <FormControl>
                                    <Input  {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        name='details'
                        control={form.control}
                        render={({ field }) => (
                            <FormItem className='my-3'>
                                <Label>details:</Label>
                                <FormControl>
                                    <Input  {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        name='phone'
                        control={form.control}
                        render={({ field }) => (
                            <FormItem className='my-3'>
                                <Label>phone:</Label>
                                <FormControl>
                                    <Input  {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <Button>Send Data</Button>
                </form>
            </Form>
        </>
    )
}
