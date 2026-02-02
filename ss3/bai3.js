let giaHanThanhCong = 0;
let giaHanThatBai = 0;

while (true) {
  let tiepTuc = prompt("Có yêu cầu gia hạn mới không? (có/không)");

  if (tiepTuc === null || tiepTuc.toLowerCase() === "không") {
    break;
  }

  if (tiepTuc.toLowerCase() !== "có") {
    alert("Vui lòng nhập có hoặc không");
    continue;
  }

  let tenBanDoc = prompt("Nhập tên bạn đọc:");
  let tenSach = prompt("Nhập tên sách:");

  let soNgayDaMuon;
  do {
    soNgayDaMuon = parseInt(
      prompt("Nhập số ngày đã mượn hiện tại (≥ 1):")
    );
  } while (isNaN(soNgayDaMuon) || soNgayDaMuon < 1);

  let soNgayGiaHan;
  do {
    soNgayGiaHan = parseInt(
      prompt("Nhập số ngày muốn gia hạn thêm (≥ 1):")
    );
  } while (isNaN(soNgayGiaHan) || soNgayGiaHan < 1);

  let tongSoNgay = soNgayDaMuon + soNgayGiaHan;

  if (tongSoNgay > 60) {
    alert("Không được gia hạn: Tổng thời gian vượt quá 60 ngày tối đa");
    giaHanThatBai++;
  } else if (soNgayDaMuon > 45) {
    alert("Không được gia hạn: Đã mượn quá lâu (>45 ngày)");
    giaHanThatBai++;
  } else {
    alert("Gia hạn thành công");
    giaHanThanhCong++;
  }
}

alert(
  "Thống kê ca làm việc:\n" +
  "Số lần gia hạn thành công: " + giaHanThanhCong +
  "\nSố lần gia hạn không thành công: " + giaHanThatBai
);
