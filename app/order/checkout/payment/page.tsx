
import StepCheckout from "../page";
import Link from "next/link";

export default function Pyment() {
    return (
        <>
            <StepCheckout />

            <h1>Info Page</h1>
            <Link href={"/order/checkout/addres"}>Addres</Link>
        </>
    );
}