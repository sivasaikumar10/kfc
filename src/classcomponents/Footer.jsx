import { Component } from "react";
import FooterCard from "../FooterCard";
import { footerData } from "../data";

export default class Footer extends Component{
    render(){
        return <>
        <footer id="footer">
           <FooterCard/>
           </footer>
           
        <footer id="footer1">
            <h2 id="footer1h2">{footerData.copyright}</h2>
           <div id="fimages_container">
                {footerData.socialLinks.map(res=>(
                    <img src={res.url} className="footerImages1"/>
                ))}
           </div>


           </footer>    
        </>
    }
}