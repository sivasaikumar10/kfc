import { Component } from "react"

export default class Offercard extends Component{
    constructor(props){
        super(props);
    }

    render(){
        return <>
         <div className="stickers">
            <img src={this.props.img} className="offerImages"/>
            <h3>{this.props.text}</h3>
            <p>Min.Order Value {this.props.min}</p>
            <u>{this.props.u}</u>
            <button className="btn">Apply Offer</button>
         </div>
        </>
    }
}