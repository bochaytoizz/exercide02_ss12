// tính tổng diện tích tam giác vuông
let a = +prompt("Hãy nhập vào số a ")
let b = +prompt("Hãy nhập vào số b ")
if(isNaN(a,b)) {
    alert("sai cú pháp, vui lòng nhập vào một số hợp lệ")
} else {
    let s = 0.5 * a * b ;
     s_trs = s.toFixed(1);
    alert( "Diện tích tam giác vuông= " + s_trs + "cm\u00B2")
}