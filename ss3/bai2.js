let soLuotTra = parseInt(prompt("Hôm nay có bao nhiêu lượt trả sách?"));
let soLuotTraMuon = 0;

if (soLuotTra > 0) {
  for (let i = 1; i <= soLuotTra; i++) {
    alert("Nhập thông tin lượt trả thứ " + i);

    let tenNguoiTra = prompt("Nhập tên người trả:");
    let tenSach = prompt("Nhập tên sách:");

    let soNgayMuon;
    do {
      soNgayMuon = parseInt(prompt("Nhập số ngày đã mượn thực tế (>= 1):"));
    } while (isNaN(soNgayMuon) || soNgayMuon < 1);

    if (soNgayMuon <= 14) {
      alert("Trả đúng hạn");
    } else if (soNgayMuon <= 21) {
      alert("Trả muộn nhẹ\nPhạt nhắc nhở");
      soLuotTraMuon++;
    } else {
      alert("Quá hạn nghiêm trọng\nCần ghi biên bản phạt");
      soLuotTraMuon++;
    }
  }

  alert(
    "Tổng số lượt trả sách: " + soLuotTra +
    "\nSố lượt trả muộn (≥ 15 ngày): " + soLuotTraMuon
  );
} else {
  alert("Số lượt trả không hợp lệ!");
}
