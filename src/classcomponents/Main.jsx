import { Component } from "react";
import Offercard from "../offercard";
import { offerData } from "../data";

export default class Main extends Component{
    render(){
        return <>
        <main id="main">
            <nav id="nav">
                <h2 id="heading">LET'S ORDER FOR DELIVERY,PICK UP,OR DINE-UP</h2>
                <button id="button">Start Order</button>
            </nav>
            <h1 id="heading1" className="tools1">BROWSE MENU CATEGORIES <span id="dashes" className="tools1">---------------------------------------------------------------------</span></h1>
            <div id="items_container">
                <div id="first_item" className="items_containers">
                    <img src="https://images.ctfassets.net/wtodlh47qxpt/wAKmOMcpTm0yfspLrl20B/a49799960b22ba96b733f54971d96825/KFC-category-EPIC-Bucket-1_All-in-one-bucket-delivery_-28th-JAN_1.jpg?fm=webp&fit=fill" alt="item" id="itemImage"/>
                    <span id="epic">EPIC BUCKET OF THE DAY</span>
                </div>
                <div id="second_item" className="items_containers">
                    <div id="first_row" className="items_rows">
                        <div id="inside1" className="inside1">
                            <img src="https://images.ctfassets.net/wtodlh47qxpt/4AcPJzGNNxfXiF1rWvlydj/2a8548a717ff678fbfb0d881b7367ba8/KFC-Gold-Burger-White-Category-23MAY_4.jpg?fm=webp&fit=fill" alt="" className="itemimages"/>
                            <span>GOLDEN EDITION</span>
                        </div>
                        <div id="inside2" className="inside1">
                            <img src="https://images.ctfassets.net/wtodlh47qxpt/7zQ4a4xD9BW9Qyl03WlTqR/bbcea04b544b8700ea7fe7834d85feb7/KFC-Box-Meals.jpg?fm=webp&fit=fill" alt="" className="itemimages"/>
                            <span>BOX MEALS</span>
                        </div>
                    </div>
                    <div id="second_row" className="items_rows">
                        <div id="inside3" className="inside1">
                            <img src="https://images.ctfassets.net/wtodlh47qxpt/5iYMlSgO8gr09Rjbn185qs/8f330ee5eb94ba4eff4f4552e361218d/KFC-Variety-Bucket.jpg?fm=webp&fit=fill" alt="" className="itemimages"/>
                            <span>VARIETY BUCKETS</span>
                        </div>
                        <div id="inside4" className="inside1">
                            <img src="https://images.ctfassets.net/wtodlh47qxpt/169o6qKazOgakFLMKkHUGY/d9d657af816a140bdaf3f5a7d64e3ef7/KFC-Veg.jpg?fm=webp&fit=fill" alt="" className="itemimages"/>
                            <span>VEG</span>
                        </div>
                    </div>
                </div>
            </div>
            <div id="container2">
                <div className="containerss">
                    <div className="itemsrow">
                        <img src="https://images.ctfassets.net/wtodlh47qxpt/2A4wJjZ8ZvCyj7RSxI3iTk/f403b8ceb2f120bf7ef36d5a913ddf6f/KFC-White-Chicken-Bucket.jpg?fm=webp&fit=fill" alt="" className="rowImages" />
                        <span>CHICKEN BUCKETS</span>
                    </div>
                    <div className="itemsrow">
                        <img src="https://images.ctfassets.net/wtodlh47qxpt/3NdeHBtjjYPHMAoOTpEZ0w/d6c6fadd15bcfa8f6bc969aa02207f0c/KFC-Burger.jpg?fm=webp&fit=fill" alt="" className="rowImages" />
                        <span>BURGERS</span>
                    </div>
                    <div className="itemsrow">
                        <img src="https://images.ctfassets.net/wtodlh47qxpt/5VQAImh8fghx8cYtmjRBxu/050c6b65545546ecca314321a5dddc15/CAT89?fm=webp&fit=fill" alt="" className="rowImages" />
                        <span>SNACKS</span>
                    </div>
                    <div className="itemsrow">
                        <img src="https://images.ctfassets.net/wtodlh47qxpt/7tEmaFwdTOKmVNf724nD21/cb386eac4c508bce817d3daa22a1d3b6/KFC-rice-bowl.jpg?fm=webp&fit=fill" alt="" className="rowImages" />
                        <span>RICE BOWLZ</span>
                    </div>
                </div>
                <div className="containerss">
                    <div id="one1" className="insideX">
                        <img src="https://images.ctfassets.net/wtodlh47qxpt/1cS5c1DDcmYuwT0g2edC3f/48712d8b753b8cb6c6abd662398fec70/KFC-Beverages.jpg?fm=webp&fit=fill" alt="" id="ImagesX1"/>
                        <span>BEVERAGE & DESERTS</span>
                    </div>
                    <div id="two2" className="insideX">
                        <img src="https://online.kfc.co.in/static/media/Finger_lickInDesk.a7d05386.svg" alt="" id="ImagesX2"/>
                    </div>
                </div>
            </div>
            <div id="lines_container">
                <div className="lines"></div>
                <div className="lines"></div>
                <div className="lines"></div>
            </div>
            <h1 id="headingdown">SAVE MORE AS YOU ORDER</h1>
            <div id="stickers_container">
                {
                    offerData.map(res=>(
                        <Offercard img={res.bannerImage} text={res.badgeText} min={res.minOrderValue} u={res.detailsLink}/>
                    ))
                }
            </div>
        </main>
        </>
    }
}



{/* <div className="stickers">
                    <img src=" alt="" className="offerImages"/>
                    <h3>FREE CLASSIC GINGER</h3>
                    <p>Min.Order Value 499</p>
                    <u>View Details</u>
                    <button className="btn">Apply Offer</button>
                </div>
                <div className="stickers">
                    <img src="" alt="" className="offerImages"/>
                    <h3>2 PC HOT & CRISPY CHICKEN @ RS 99</h3>
                    <p>Min.Order Value 499</p>
                    <u>View Details</u>
                    <button className="btn">Apply Offer</button>
                </div>
                <div className="stickers">
                    <img src="" alt="" className="offerImages"/>
                    <h3>UP TO 100 RS OFF</h3>
                    <p>Min.Order Value 699</p>
                    <u>View Details</u>
                    <button className="btn">Apply Offer</button>
                </div>
                <div className="stickers">
                    <img src="" alt="" className="offerImages"/>
                    <h3>RS 75 OFF</h3>
                    <p>Min.Order Value 599</p>
                    <u>View Details</u>
                    <button className="btn">Apply Offer</button>
                </div> */}