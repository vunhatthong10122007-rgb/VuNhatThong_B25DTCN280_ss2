let nameBook = prompt("Tên sách:");
let category = prompt("thể loại: ");
let status = prompt("nhạp tình trạng sách:");

if(category === "lịch sử" || category === "khoa học"){
    if(status === "có sẵn" ){
        console.log("sách này có sẵn trong thư viện");
    }else{
        console.log("sách này ko có sẵn.");
    }
}else if(category === "văn học" || category === "truyện"){
    console.log("sách này để đọc giải trí");
}else{
    console.log("ko có sách này");
}
