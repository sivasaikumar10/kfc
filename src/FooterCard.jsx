import { Component } from "react";
import { footerData } from "./data";

export default class FooterCard extends Component{
    render(){
        return <>

        <img src={footerData.brand.logo} id="footerImage"/>
        
        {footerData.columns.map(res=>(
            <>
            <div className="footer_items">
                <h2>{res.heading}</h2>
                {res.links.map(res2=>(
                    <span>{res2}</span>
                ))}
            </div>
            </>
        ))}

        <div className="footer_items" id="location_footer">
                
            <img src={footerData.extras.findStore.icon}/>
            <span>{footerData.extras.findStore.text}</span>
        
        </div>

        <div className="footer_items">
            {footerData.extras.appLinks.map(res1=>(
            <img src={res1.url} className="playImage"/>
        ))}
        </div>
        </>
        
    }
}