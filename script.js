const check = document.getElementById("check")
function dark(){
    const element = document.body;
    if (check.checked) {
        element.classList.add("light")
        localStorage.setItem("light", "true");
    } else {
        element.classList.remove("light")
        localStorage.setItem("light", "false");
    }
}

addEventListener("DOMContentLoaded", () =>{
    const dark_status = localStorage.getItem("light")
    if (dark_status === "true") {
        
        check.checked = true;
    } else {
        
        check.checked = false;
    }
    dark();
})
check.addEventListener("change", dark);

var i = 0;
var txt = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque iaculis magna sit amet suscipit tincidunt. Nulla id quam sapien. Praesent finibus, felis dapibus placerat fermentum, urna lorem tincidunt odio, non dictum massa dolor quis ante. Donec consectetur nisi felis, nec rhoncus libero luctus et. Aliquam erat volutpat. Praesent vulputate tempor mauris non scelerisque. Aliquam facilisis tempus lacinia. Duis massa lacus, aliquam in dolor viverra, dictum scelerisque ex. Sed sed ipsum dictum, ultricies nibh eu, ultrices odio. Quisque interdum nulla ac eros commodo, sed porta nunc fringilla. In ex libero, ullamcorper sit amet tellus ac, euismod dictum libero. In aliquet eu erat in mollis. Sed erat orci, tincidunt ac ullamcorper eget, ullamcorper id justo. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Curabitur lobortis quam mi, non faucibus nunc lacinia ut."
var speed = 5;

function texttype(){
    if(i<txt.length){
        document.getElementById("txtSobre").innerHTML +=txt.charAt(i);
        i++;
        setTimeout(texttype, speed)
    }
}
addEventListener("DOMContentLoaded", () =>{
    texttype();
})