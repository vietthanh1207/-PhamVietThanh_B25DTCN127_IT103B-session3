let soLuotMuon = parseInt(prompt("Hôm nay có bao nhiêu lượt mượn sách?"));

if (soLuotMuon > 0) {
  for (let i = 1; i <= soLuotMuon; i++) {
    alert("Nhập thông tin lượt mượn thứ " + i);

    let tenNguoiMuon = prompt("Nhập tên người mượn:");
    let tenSach = prompt("Nhập tên sách:");
    let soNgayMuon = parseInt(prompt("Nhập số ngày mượn (1 - 30):"));

    if (soNgayMuon > 14) {
      alert(
        "Cảnh báo: Thời gian mượn vượt quy định (tối đa 14 ngày)"
      );
    } else {
      alert("Mượn thành công");
    }
  }

  alert("Tổng số lượt mượn trong ngày: " + soLuotMuon);
} else {
  alert("Số lượt mượn không hợp lệ!");
}
