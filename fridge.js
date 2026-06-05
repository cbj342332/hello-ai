// 페이지가 로드되면 실행
document.addEventListener("DOMContentLoaded", function () {
  const foodForm = document.getElementById("foodForm");
  const foodNameInput = document.getElementById("foodName");
  const expiryDateInput = document.getElementById("expiryDate");
  const foodList = document.getElementById("foodList");
  const emptyMessage = document.getElementById("emptyMessage");

  // 등록 버튼(폼 제출)을 눌렀을 때
  foodForm.addEventListener("submit", function (event) {
    // 페이지가 새로고침되지 않도록 막기
    event.preventDefault();

    const foodName = foodNameInput.value.trim();
    const expiryDate = expiryDateInput.value;

    // 입력값이 비어 있으면 등록하지 않음
    if (!foodName || !expiryDate) {
      return;
    }

    // 목록에 식품 추가
    addFoodItem(foodName, expiryDate);

    // 입력창 비우기
    foodForm.reset();

    // 식품명 입력창에 다시 포커스
    foodNameInput.focus();
  });

  // 식품을 목록에 추가하는 함수
  function addFoodItem(name, dateString) {
    // 빈 목록 안내 문구 숨기기
    emptyMessage.classList.add("hidden");

    const listItem = document.createElement("li");
    listItem.className = "food-item";

    const nameElement = document.createElement("span");
    nameElement.className = "food-name";
    nameElement.textContent = name;

    const dateElement = document.createElement("span");
    dateElement.className = "food-date";
    dateElement.textContent = formatDate(dateString);

    // 유통기한이 3일 이내면 빨간색으로 표시
    if (isExpiringSoon(dateString)) {
      dateElement.classList.add("soon");
      dateElement.textContent += " (곧 만료!)";
    }

    listItem.appendChild(nameElement);
    listItem.appendChild(dateElement);
    foodList.prepend(listItem);
  }

  // 날짜를 "2026년 6월 6일" 형식으로 바꾸기
  function formatDate(dateString) {
    const date = new Date(dateString + "T00:00:00");
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    return year + "년 " + month + "월 " + day + "일";
  }

  // 유통기한이 오늘부터 3일 이내인지 확인
  function isExpiringSoon(dateString) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const expiry = new Date(dateString + "T00:00:00");
    const diffDays = (expiry - today) / (1000 * 60 * 60 * 24);

    return diffDays >= 0 && diffDays <= 3;
  }
});
