let book = prompt("nhập số lượng sách sách:");

if(book <= 10){
    console.log("Thư viện có ít sách");
}else if(book > 10 && book <= 20){
    console.log("Thư viện có số lượng sách vừa đủ");
}else if(book>20){
    console.log("Thư viện có nhiều sách");
}