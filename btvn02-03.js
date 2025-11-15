a = +prompt(`Hãy nhập vào chiều dài`)
if(isNaN(a)) {
     alert("sai cú pháp, xin mời nhập đúng cú pháp")
} else {
    let b = a * a ;
     alert("Diện tích = " + b + "cm\u00B2");
}