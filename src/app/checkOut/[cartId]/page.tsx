import React from 'react'
import ChekOut from '../_Componennets/CeheckOut'

export default async function page({params}:{params:Promise<{cartId:string}>}) {
  const {cartId} = await params
  return (
    <div><ChekOut cartId={cartId}></ChekOut></div>
  )
}
