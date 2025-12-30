import { Component } from "react";
import Header from "./classcomponents/Header";
import Main from "./classcomponents/Main";
import Footer from "./classcomponents/Footer";

export default class KFCfile extends Component{
    render(){
        return <>
           <Header/>
            <Main />
           <Footer/>
        </>
    }
}