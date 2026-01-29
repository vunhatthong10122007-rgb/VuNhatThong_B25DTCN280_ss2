let nameBook = prompt("Tên sách:");
let name = prompt("tên người mượn: ");
let like = Number(prompt("nhập mức độ yêu thích:"));

if(like === 1 || like === 2){
    console.log("Sách này bạn có thể cân nhắc mượn lại sau");
}else if(like === 3){
    console.log("Sách này khá ổn, có thể mượn");
}else if(like ===4 || like === 5){
    console.log("Đây là cuốn sách yêu thích của bạn, hãy đọc ngay!");
}