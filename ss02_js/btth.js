let userName = "Nguyễn Văn A";
let role = "student";
let blance = 50000;
let cardStatus = true ;
let expirationDate = 5;
let roleMessage = "";
let resultBorrowBook ="";
let fineAmount = 0;

switch (role) {
    case "admin":
        console.log("Chào Admin, bạn có toàn quyền hệ thống");
        roleMessage = "Chào Admin, bạn có toàn quyền hệ thống";
        break;
    case "student":
        console.log("Chào sinh viên, bạn có thể mượn sách");
        roleMessage = "Chào sinh viên, bạn có thể mượn sách";
        if (userName.trim() && blance > 0 && cardStatus) {
            console.log("ĐƯỢC PHÉP MƯỢN SÁCH");
            resultBorrowBook ="ĐƯỢC PHÉP MƯỢN SÁCH";
            if (expirationDate<=0) {
                console.log("Cảm ơn bạn đã trả đúng hạn");
            } else if (expirationDate>=1 && expirationDate<=5) {
                console.log("Số tiền phạt là: ",expirationDate*5000);
                fineAmount = expirationDate*5000;
            } else if (expirationDate>=6 && expirationDate<=10) {
                console.log("Số tiền phạt là: ",expirationDate*10000);
                fineAmount = expirationDate*10000;
            } else {
                console.log("Số tiền phạt là: ",200000);
                console.log(console.warn("TÀI KHOẢN BỊ KHÓA!"));
                fineAmount = expirationDate*200000;
                resultBorrowBook ="KHÔNG ĐƯỢC PHÉP MƯỢN SÁCH";
            }
        } else {
            if (!userName) {
                console.log("YÊU CẦU BỊ TỪ CHỐI. Lý do: tên người dùng bị trống!");
            } else if (blance <= 0) {
                console.log("YÊU CẦU BỊ TỪ CHỐI. Lý do: số dư trong tài khoản không đủ!");
            } else {
                console.log("YÊU CẦU BỊ TỪ CHỐI. Lý do: thẻ không hoạt động!");
            }
        }
        break;
    case "guest":
        console.log("Chào khách, bạn chỉ có thể đọc tại chỗ");
        roleMessage = "Chào khách, bạn chỉ có thể đọc tại chỗ";
        break;
    default:
        console.log("Lỗi: Vai trò không hợp lệ!");
        roleMessage = "Lỗi: Vai trò không hợp lệ!";
        break;
}

console.log(`
--- HỆ THỐNG MƯỢN TRẢ ---

    Người dùng: ${userName.toUpperCase()}

    Quyền hạn: ${roleMessage}

    Kết quả mượn: ${resultBorrowBook}

    Tình trạng trả sách: Quá hạn ${expirationDate} ngày

    Tiền phạt: ${fineAmount} VNĐ `);