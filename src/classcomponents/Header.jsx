import { Component } from "react";

export default class Header extends Component{
    render(){
        return <>
        <div id="main_container">
            <header id="header">
                <img src="https://online.kfc.co.in/static/media/Search_Pin.e88a4d93.svg" alt="location" />
                <span>Allow location access for local store menu and promos</span>
                <button id="locationbutton">Set Location</button>
            </header>
            <nav id="navbar">
               <div id="div1" className="divs">
                <img src="https://online.kfc.co.in/static/media/kfcLogo.492728c6.svg" alt="kfclogo"  className="tools"/>
                <span className="tools">Menu</span>
                <span className="tools">Deals</span>
               </div>
                <div id="div2" className="divs tools">
                <img src="https://images.ctfassets.net/wtodlh47qxpt/6bJdGLRkksNvWP4LI9ZiFF/cb89d6393492fd093e0f99980abfa39e/Account_Icon.svg?h=36&w=36&fm=webp&fit=fill" alt="signImage" id="simage" className="tools"/>
                <span className="tools">Sign in</span>
                <span id="dash" className="tools">|</span>
                <img src="./kfc.png" alt="logo" id="kfcImage" className="tools"/>
                </div>
            </nav>
        </div>
        </>
    }
}