let name = prompt("Nhập tên người dùng:");
let user = prompt("Nhập vai trò(admin/student/guest):");
let balance = Number(prompt("Số dư tài khoản thẻ:"));
let status = prompt("Trạng thái thẻ: ");
let overdue = Number(prompt("Số ngày quá hạn trả sách: "));


user = user.toLocaleLowerCase();

console.log("--- HỆ THỐNG MƯỢN TRẢ ---");

if(user === "admin"){
    console.log("Quyền hạn: Chào Admin, bạn có toàn quyền hệ thống.");
}else if(user === "student"){
    console.log("Quyền hạn: Chào sinh viên, bạn có thể mượn sách.");
}else if(user === "guest"){
    console.log("Quyền hạn: Chào khách, bạn chỉ có thể đọc tại chỗ.");
}else{
    console.log( "Lỗi: Vai trò không hợp lệ!");
}

if(name  !== null && (user === "admin" || user === "student") && balance !== 0 && status !== null){
    console.log("Kết quả mượn: ĐƯỢC PHÉP MƯỢN SÁCH");
}else if(name  === null && (user === "admin" || user === "student" ) && balance !== 0 && status !== null){
    console.log("Kết quả mượn: YÊU CẦU BỊ TỪ CHỐI (tên không hợp lệ!)");
}else if(name  !== null && (user !== "admin" && user !== "student" && user !== "guest") && balance !== 0 && status !== null){
    console.log("Kết quả mượn: YÊU CẦU BỊ TỪ CHỐI (vai trò không hợp lệ!)");
}else if(name  !== null && (user === "admin" || user === "student") && balance === 0 && status !== null){
    console.log("Kết quả mượn: YÊU CẦU BỊ TỪ CHỐI (số dư ko đủ!)");
}
else if(name  !== null && (user === "admin" || user === "student") && balance !== 0 && (status === null || status === "")){
    console.log("Kết quả mượn: YÊU CẦU BỊ TỪ CHỐI (thẻ không thể sử dụng!)");
}else{
    console.log("Kết quả mượn: YÊU CẦU BỊ TỪ CHỐI");
}

console.log(`Tình trạng trả sách: Quá hạn ${overdue} ngày`);

if(overdue === 0){
    console.log("Cảm ơn bạn đã trả đúng hạn.");
}else if(overdue>=1 && overdue<=5){
    console.log(`Tiền phạt: ${5*overdue}.000đ`);
}else if(overdue>=6 && overdue<=10){
    console.log(`Tiền phạt: ${10*overdue}.000đ`);
}else{
    console.log("Tiền phạt: 200.000đ ");
    console.log("TÀI KHOẢN BỊ KHÓA!!!!!!!!!");
}