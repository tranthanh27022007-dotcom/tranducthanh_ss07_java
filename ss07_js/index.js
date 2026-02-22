// Tính tổng các phần tử trong mảng
const secondArray = [10, 43, 28, 44, 11, 20];

let result_2 = 0;
for (let i = 0; i < secondArray.length; i++) {
    result_2 += secondArray[i];
};

// Các loại function trong javaScript
// 1. Function declaration(Có cơ chế hoisting)
function getFullName(firstName, lastName = "Nam") {
    console.log(firstName, lastName);

    return `${firstName} ${lastName}`; //Giá trị trả về 
}

// Gọi hàm
getFullName("Nguyễn Văn", "Tâm");

// 2. Function expression
const getEmail = function(email){
    return email;
}

console.log("Email của tôi là: ", getEmail("nva@gmail.com"));

// 3. Arrow Function
const getFullAddress = (addressDetail, province, ward, country) => {
    return `${addressDetail}, ${province}, ${ward}, ${country}`;
};

console.log("Địa chỉ: ", getFullAddress(
    "123 Đường cầu giấy", 
    "Phường dịch vọng", 
    "TP Hà Nội", 
    "Việt Nam"
    )
);
const sum = (firsrNumber, secondNumber) => {
    return firsrNumber + secondNumber;
}

console.log("Sum: ", sum(10, 20));


const firstArray = [10, 43, 98, 34, 19, 40];
const sumNumber = function (sum) {
    for (let num of firstArray) {
        sum += num;
    }
    return sum;
}
const result = sumNumber(0);
console.log("Tổng là:", result);
