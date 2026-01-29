let isActive = "true";
let isActive_v2 = true;

console.log(typeof isActive);
console.log(typeof isActive_v2);

let check = 5 == "5";
let check_v2 = 5 === "5";
let check_v3 = 5!=4;


console.log(check);
console.log(check_v2);
console.log(check_v3);



// câu điều kiện if else
let age = Number(prompt("Nhập số tuổi"));

if(age<25){
    console.log("tôi đủ tuổi đi làm");
}else if(age<40) {
    console.log("tôi chưa đủ tuổi đi theo ông bà");
}else{
    console.log("trẻ khó bảo, già khó ở");
}

// toán tủ ba ngôi 

let city = age > 25 ? "hà nội" : "ninh bình"
console.log(city)


// toan tử logic

let diem = 9;
let tuoi = 10;

if(tuoi>10 && diem<9){
    console.log("tạch r học lại đi ");
}else{
    console.log("đỗ đại hoc roi");  
}


// switch case
let day = 2     ;
 switch (day) {
    case 1:
        console.log("còn 9");
        break;
    case 2:
        console.log("còn 8");
        break;
    
    default:
        break;
 }

//  falsy
// null, 0, NaN, "", false
let aget ;

if(aget){
    console.log("gia trị true");
}else{
    console.log("giá trị false");
}

let username = "";
let displayName = username || "Guest";

console.log(displayName);