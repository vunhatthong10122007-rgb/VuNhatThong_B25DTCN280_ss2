let nameBook = prompt("Tên sách:");
let status = prompt("nhập tình trạng sách:");
let yearSx = Number(prompt("Năm xuất bản: "));

if(status === "có sẵn" && (new Date().getFullYear()-yearSx) === 5){
    console.log("Sách này mới và có sẵn để mượn");
}else if(status === "có sẵn" && (new Date().getFullYear()-yearSx) > 5){
    console.log("Sách này có sẵn nhưng đã lâu năm");
}else if(status === "đã mượn" && (new Date().getFullYear()-yearSx) <= 10){
    console.log("Sách này đã mượn nhưng khá mới, có thể mượn lại sau");
}else if(status === "đã mượn" && (new Date().getFullYear()-yearSx) > 10){
    console.log("Sách này đã mượn và khá cũ");
}