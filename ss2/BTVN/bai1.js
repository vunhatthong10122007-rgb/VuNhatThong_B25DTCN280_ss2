let nameBook = prompt("Tên sách:");
let name = prompt("tên tác giả: ");
let yearSx = Number(prompt("Năm xuất bản: "));

if(new Date().getFullYear() === yearSx){
    console.log("Đây là sách mới!");
}else if((new Date().getFullYear() - yearSx) <= 5 ){
    console.log("Sách khá mới");
}else{
    console.log("Sách đã cũ");
}