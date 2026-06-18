"use client";

import dynamic from "next/dynamic";
import { useState, useEffect } from "react";
import StepCheckout from "../page";
import Link from "next/link";
import "../../css/addres.css"
import { Location } from "../../../components/LeafletMap";
import { useAuth } from "@/app/context/AuthContext";
import { useCart } from "@/app/context/CartContext";
import { useRouter } from "next/navigation";

const LeafletMap = dynamic(
    () => import("../../../components/LeafletMap"),
    {
        ssr: false,
    }
);

export default function Addred() {
    const [position, setPosition] = useState<[number, number] | null>(null);
    const [address, setAddress] = useState<Location>();
    const [customerName, setCustomerName] = useState<string>("");
    const [addresApi, setAddressApi] = useState<string>("")
    const [homenumber, setHomeNember] = useState<string>("")
    const [phon, setPhon] = useState<string>("")
    
    const router = useRouter();

    const { user } = useAuth()
    const { cart } = useCart()

    useEffect(() => {
        if (user?.username) {
            setCustomerName(user.username);
        }
    }, [user]);

    useEffect(() => {
        if(address?.village?.length){
            const data: string = address.village + "," + " " + address.county +"," + " " + address.province
            setAddressApi(data)
        }
    }, [address])

    return (
        <>
            <StepCheckout />

             <br /><br />
            <div className="address">
               <div className="card-address">
                 <div className="box-up">
                    <div className="box-text">
                        <h1>Customer Info</h1>
                    </div>
                    <div className="box-info">
                        <div className="box-ipu01">
                            <label htmlFor="">ชื่อผู้สั่ง</label>
                            <input
                                type="text"
                                value={customerName}
                                onChange={(e) => setCustomerName(e.target.value)}
                            />
                        </div>
                        <div className="box-ipu01">
                            <label htmlFor="">เบอร์มือถือ</label>
                            <input type="text" value={phon} onChange={(e) => setPhon(e.target.value)}/>
                        </div>
                    </div>
                </div>

                <br /><br /><br />

                <div className="card-map">
                    <div className="box-text02">
                        <h1>Delivery Address</h1>
                    </div>
                    <div>
                        <div className="box-map">
                              <LeafletMap
                                onSelect={(position, address) => {
                                    setPosition(position);
                                    setAddress(address);
                                }}
                            />
                        </div>
                    </div>

                    <div className="box-address">
                        <div>
                            <label htmlFor="">ที่อยู่(114/3 ....)</label>
                            <input type="text" value={homenumber} onChange={(e) => setHomeNember(e.target.value)}/>
                        </div>
                        <br />
                        <div>
                            <label htmlFor="">เขต</label>
                            <input type="text" value={addresApi || "เลือกที่อยู่ในแผ่นที่"}/>
                        </div>
                        <br />
                        <div>
                            <label htmlFor="">รายละเอียดในการส่ง</label>
                            <input type="text" />
                        </div>
                        <br />
                        <div>
                            <p>ระยะทาง {address?.distance || 0 } เมตร</p>
                        </div>
                    </div>
                </div>
               </div>

               <div className="card-cart">
                    <h1>สรุปการสั่งซื้อ</h1>
                    <br />
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px'}}>
                        {cart?.cart.items.map((m) => (
                            <div className="box-cartItem" key={m.id}>
                                <div className="box-img">
                                    <img src={m.menuItem.image} alt="" />
                                </div>
                                <div className="box-text03">
                                    <p>{m.menuItem.name}</p>
                                    <span className="box-price">฿{m.menuItem.price}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                    <br /><br />
                    <div className="card-total">
                    <div className="box-total">
                            <div className="total01">
                                <p>ราคารวม:</p>
                            </div>
                            <hr />
                            <div  className="total02">
                                {cart?.total}
                            </div>
                    </div>
                        <div className="box-total">
                            <div className="total01">
                                <p>Delivery Fee:</p>
                            </div>
                            <hr />
                            <div  className="total02">
                                Free
                            </div>
                    </div>
                        <div className="box-total">
                            <div className="total01">
                                <p>Service Fee:</p>
                            </div>
                            <hr />
                            <div  className="total02">
                                Free
                            </div>
                    </div>
                        <div className="box-total">
                            <div className="total01">
                                <p>Total:</p>
                            </div>
                            <hr />
                            <div  className="total02">
                                {cart?.total}
                            </div>
                    </div>
                    <br />
                    <button className="bt-total" onClick={() => {router.push("/order/checkout/payment")}}>ชำระเงิน </button>
                    </div>
               </div>
            </div>
        </>
    );
}