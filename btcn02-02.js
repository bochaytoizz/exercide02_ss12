 let m = +prompt("Hãy nhập vào số mét bất kỳ! ")
 if(isNaN(m)) {
    alert("Bạn nhập cú pháp không hợp lệ, xin vui lồng nhập vào một số")
 } else {
    let feet = m * 3.28084 ; // công thức
    let feet_str = feet.toFixed(1); // làm tròn số thập phân
    alert( m + "m=" + feet_str + "ft");
 }
