let tongSach = 0;
let sachMat = 0;
let sachHetHang = 0;
let sachTonKhoNhieu = 0;
let sachTonKhoBinhThuong = 0;

while (true) {
  let tiepTuc = prompt("Tiếp tục kiểm kê sách tiếp theo? (có/không)");

  if (tiepTuc === null || tiepTuc.toLowerCase() === "không") {
    break;
  }

  if (tiepTuc.toLowerCase() !== "có") {
    alert("Vui lòng nhập có hoặc không");
    continue;
  }

  let maSach;
  do {
    maSach = prompt("Nhập mã sách:");
  } while (maSach === null || maSach.trim() === "");

  let tenSach = prompt("Nhập tên sách:");

  let soLuong;
  do {
    soLuong = parseInt(
      prompt("Nhập số lượng thực tế trong kho (≥ 0):")
    );
  } while (isNaN(soLuong) || soLuong < 0);

  let tinhTrang;
  do {
    tinhTrang = parseInt(
      prompt(
        "Nhập tình trạng sách:\n1 - Bình thường\n2 - Mất"
      )
    );
  } while (tinhTrang !== 1 && tinhTrang !== 2);

  tongSach++;

  if (tinhTrang === 2) {
    sachMat++;
  } else if (soLuong === 0) {
    sachHetHang++;
  } else if (soLuong >= 10) {
    sachTonKhoNhieu++;
  } else {
    sachTonKhoBinhThuong++;
  }
}

alert(
  "BÁO CÁO KIỂM KÊ\n" +
  "Tổng số sách đã kiểm kê: " + tongSach + " cuốn\n" +
  "Số sách mất: " + sachMat + " cuốn\n" +
  "Số sách hết hàng: " + sachHetHang + " cuốn"
);
