import hed_nav from "./Header-img/Header_navig.png"
import hed_icon_1 from "./Header-img/Head_icon.png"
import hed_icon_2 from "./Header-img/Head_icon2.png"
import hed_icon_3 from "./Header-img/Head_icon-4.png"
import hed_icon_4 from "./Header-img/Head_icon-5.png"

import "./Header.css"

function  Header() {
    return (
        <header>
           <div className="hed">
            <div className="header-left">
                <img src={hed_nav}/>
                <div>
                    <a href="#">Home</a>
                    <a href="#">Collections</a>
                    <a href="#">New</a>
                </div>
            </div>
            <div className="header-center">
                <img src={hed_icon_1}/>
            </div>
            <div className="header-right">
                <img src={hed_icon_2}/>
                <div className="divv">
                 <button className="btn-hed">Cart</button>
                    <img src={hed_icon_3}/>
                </div>
                <img src={hed_icon_4} />
            </div>
           </div>
        </header>
    )
}

export default Header