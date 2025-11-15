// kiểm tra số nhập vào xem có phải là tuổi của một người hay không
let a = +prompt("Hãy nhập vào số tuổi của bạn!");
if(isNaN(a) && a <= 0 && a >= 120) {
    alert("sai cú pháp, xin mời nhập vào đúng cú pháp!!!")
} else {
    alert(a + " là số tuổi đúng của một người");
}