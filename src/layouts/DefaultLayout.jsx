import { Outlet } from "react-router";
import Header from "../components/Header";
import Footer from "../components/Footer";
import CartMenu from "../components/CartMenu";

export default function DefaultLayout({cartItems, removeCartItem, buyAll}){
    return(
        <>
            <Header cartItems={cartItems}></Header>
            <CartMenu cartItems={cartItems} removeCartItem={removeCartItem} buyAll={buyAll}></CartMenu>
            <Outlet></Outlet>
            <Footer></Footer>
            
        </>
    )
}