let tongPhanHoi = 0;
let khieuNaiNghiemTrong = 0;
let khieuNaiTrungBinh = 0;
let khieuNaiNhe = 0;
let deXuatCaiThien = 0;
let phanHoiTichCuc = 0;

while (true) {
  let tiepTuc = prompt(
    "Có khiếu nại/phản hồi mới từ bạn đọc không? (có/không)"
  );

  if (tiepTuc === null || tiepTuc.toLowerCase() === "không") {
    break;
  }

  if (tiepTuc.toLowerCase() !== "có") {
    continue;
  }

  let tenBanDoc;
  do {
    tenBanDoc = prompt("Nhập tên bạn đọc:");
  } while (tenBanDoc === null || tenBanDoc.trim() === "");

  let maThe = prompt("Nhập mã thẻ bạn đọc (có thể để trống):");

  let loai;
  do {
    loai = parseInt(
      prompt(
        "Nhập loại phản hồi:\n1 - Khiếu nại\n2 - Đề xuất cải thiện\n3 - Phản hồi tích cực"
      )
    );
  } while (![1, 2, 3].includes(loai));

  let mucDo = 0;
  if (loai === 1) {
    do {
      mucDo = parseInt(
        prompt(
          "Nhập mức độ nghiêm trọng:\n1 - Nhẹ\n2 - Trung bình\n3 - Nghiêm trọng"
        )
      );
    } while (![1, 2, 3].includes(mucDo));
  }

  let noiDung = prompt("Nhập nội dung ngắn gọn:");

  tongPhanHoi++;

  if (loai === 1 && mucDo === 3) {
    console.log("→ Chuyển ngay lãnh đạo - Khiếu nại nghiêm trọng");
    khieuNaiNghiemTrong++;
  } else if (loai === 1 && mucDo === 2) {
    console.log("→ Ghi nhận, sẽ xử lý trong ngày - Khiếu nại trung bình");
    khieuNaiTrungBinh++;
  } else if (loai === 1 && mucDo === 1) {
    console.log("→ Xử lý ngay tại quầy - Khiếu nại nhẹ");
    khieuNaiNhe++;
  } else if (loai === 2) {
    console.log("→ Cảm ơn! Đề xuất đã được ghi nhận");
    deXuatCaiThien++;
  } else if (loai === 3) {
    console.log("→ Cảm ơn bạn đã phản hồi tích cực!");
    phanHoiTichCuc++;
  }
}

console.log("===== BÁO CÁO CUỐI CA =====");
console.log("Tổng số phản hồi/khiếu nại đã xử lý: " + tongPhanHoi);
console.log("Số khiếu nại nghiêm trọng (mức 3): " + khieuNaiNghiemTrong);
console.log("Số khiếu nại trung bình (mức 2): " + khieuNaiTrungBinh);
console.log("Số khiếu nại nhẹ (mức 1): " + khieuNaiNhe);
console.log("Số đề xuất cải thiện: " + deXuatCaiThien);
console.log("Số phản hồi tích cực: " + phanHoiTichCuc);
