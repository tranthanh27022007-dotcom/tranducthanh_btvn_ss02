// Sự khác nhau giữa 2 toán tử so sánh: == và ===
   // toán tử == so sánh tương đối: chỉ so sánh giá trị và ko so sánh kiểu dữ liệu(hạn chế)
   //Toán tử === sẽ so sánh tuyệt đối: so sánh cả giá trị và kiểu dữ liệu của 1 biến(nên dùng)
const variable_1 = 10;
const variable_2 = "10";

console.log("Sự khác nhau khi dùng ==", variable_1 == variable_2);
console.log("Sự khác nhau khi dùng ==", variable_1 === variable_2);

// sự khác nhau giữa toán tử so sánh: != và !==

console.log("Khác nhau với toán tử != ", variable_1 != variable_2); //false
// Logic kiểm tra với !=
    // 1. So sánh giá của 2 biến ( không quan tâm kiểu dữ liệu) => lúc này kết quả true
    // 2. Phủ định lại kết quả trên: !true => false

console.log("Khác nhau với toán tử !== ", variable_1 !== variable_2); //true
// Logic kiểm tra với !==
    // 1. So sánh giá trị và kiểu dữ liệu của 2 biến => kết quả là false
    // 2. Phủ định lại kết quả trên: !false => true

// Toán tử Logic (&& - AND và || - OR)
    // 1. Toán tử AND: Logic sử lý: Duyệt từ bên trái qua phải, nếu bên trái đúng thì tiếp tục duyệt đến lúc nào kết thúc thì trả về khối cuối cùng
const statement_1 = 5 > 2 && 10 > 5 && 0 && 10 && 5;
console.log("Result_1: ", statement_1);

    // 2. Toán tử OR: Logic sử lý: Duyệt từ trái qua phải nếu chỉ cần 1 điều kieenh đúng thì sẽ lấy chính số đó
const statement_2 = 5 > 2 || 4 > 3 || 10;
console.log("Result_2: ", statement_2);

// Câu lệnh rẽ nhánh
    // 1. Nếu có 1 điều kiện
    const myAge = 18;
if(myAge >= 18){
    console.log("Đủ tuổi lái xe");
}

    // 2. Nếu có 2 diều kiện
if(myAge >= 18){
    console.log("Đủ tuổi lái xe");
} else {
    console.log("Chưa đủ tuổi lái xe!")
}

    // 3. Nếu có từ 2 điều kiện trở nên, và điều kiện phải nằm trong khoảng
//if(){} else if {} else {}

    // 4. Sử dụng switch - case: sử dụng toán tử so sánh === để kiểm tra :Thường được sử dụng trong trường hợp bộ điều kiện là phép so sánh phổ biến với 1 tập hợp các giá trị
// switch(){case}

const day ="3";
switch (day) {
    case 2:
        console.log("Thứ 2");
        break;
    case 3:
        console.log("Thứ 3");
        break;
    case 4:
        console.log("Thứ 4");
        break;
    case 5:
        console.log("Thứ 5");
        break;
    case 6:
        console.log("Thứ 6");
        break;
    case 7:
        console.log("Thứ 7");
        break;
    case 8:
        console.log("Thứ chủ nhật");
        break;

    default:
        console.log("Giá trị nhập vào ko hợp lệ !!!")
        break;
}

//in ra tên quyền: Cho các quyền sau: admin(quản trị viên), user(người dùng), customer(khách hàng), employee(nhân viên)

const role = "admin";

switch (role_1) {
    case "admin":
        console.log("Quản trị viên");
        break;
    case "user":
        console.log("Người dùng");
        break;
    case "customer":
        console.log("Khách hàng");
        break;
    case "employee":
        console.log("Nhân viên");
        break;

    default:
        console.log("Quyền ko hợp lệ !!!");
        break;
}