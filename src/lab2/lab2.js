console.log("Lab 2");

const tinhTrungBinh = (toan , van , anh) => {
    return (toan + van + anh) / 3 ;
}

console.log("Điểm trung bình của 7, 8, 9 là: " + tinhTrungBinh(7,8,9));

const xepLoai = (diemTB) => {
    if (diemTB >= 9) {
        return "Xuất sắc";
    }
    else if (diemTB >= 8 && diemTB < 9) {
        return "Giỏi";
    }
    else if (diemTB >= 6.5 && diemTB < 8) {
        return "Khá";
    }
    else{
        return "Trung bình";
    }
}

console.log("Học sinh với điểm trung bình 8.5 xếp loại: " + xepLoai(9.5));
console.log("Học sinh với điểm trung bình 7.0 xếp loại: " + xepLoai(7.0));
console.log("Học sinh với điểm trung bình 5.5 xếp loại: " + xepLoai(5.5));