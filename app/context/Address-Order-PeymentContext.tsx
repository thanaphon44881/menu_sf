'use client'

import { createContext, useContext, useEffect, useState } from "react"
import { useAuth } from "./AuthContext"
import { AuthPCart, useCart } from "./CartContext";
import { useRouter } from "next/navigation";

export interface Address {
    id?: number;
    address: string;
    username: string;
    phone: string;
    lat: string;
    lng: string;
    description: string,
    home: string,
    distance: string
}

type AuthAddRess = {
    AddressPosts: ((address: Address) => Promise<void>)
    OrderPost: ((addressId: number) => Promise<void>)
    addresss: Address | null
}


const  AuthOderAll = createContext<AuthAddRess | null>(null)

export const AuthOrderAll = ({ children }: { children: React.ReactNode }) => {
    const [addresss, setAddresss] = useState<Address | null>(null)

    const {user, loading} = useAuth()
    const {CartsAPI} = useCart()
    
    const router = useRouter();

    const AddressPosts = async(address: Address) => {
        try{
            const re = await fetch("http://localhost:8000/address/address",
                {
                    method: "POST",
                    credentials: "include",
                     headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(address),
                }
            )
            const re_json = await re.json()
            if(!re.ok){
                throw new Error("Error :", re_json.message)
            }
            await AddressGet()
            alert("Save All This OK")
        }catch(err){
            console.error(err)
        }
    }
    useEffect(() => {
        AddressGet()
    }, [user])

    const AddressGet = async () =>{
        try{
            if (!user) return
            const rs = await fetch("http://localhost:8000/address/address", {
                credentials: "include"
            })

            const data = await rs.json()
            if(!rs.ok){
                throw new Error("Error", data.message)
            }

            setAddresss(data.message)

        }catch(err){
            console.error(err)
        }
    }

    const OrderPost = async (addressId: number) => {
        try{
            const rs = await fetch("http://localhost:8000/order/orders", {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({addressId})
            })

            const data = await rs.json()

            if(!rs.ok){
                throw new Error("Error :", data.message)
            }

            // router.push(`/order/tracking/${data.orderId}`);
            await CartsAPI()
            router.push('/u/cart')

        }catch(err){
            console.error(err)
        }
    }


    return (
        <AuthOderAll.Provider value={{AddressPosts, OrderPost, addresss}}>
            {children}
        </AuthOderAll.Provider>
    )
}
export const useOrderAll = () => {
    const ctx = useContext(AuthOderAll)
    if (!ctx) throw new Error("useCart must be used inside AuthPCart")
    return ctx
}