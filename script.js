// 페이지가 완전히 로드된 후 실행
document.addEventListener("DOMContentLoaded", function () {
  // HTML에서 버튼 요소를 id로 찾아옴
  const greetButton = document.getElementById("greetButton");

  // HTML에서 메시지를 표시할 영역을 id로 찾아옴
  const messageElement = document.getElementById("message");

  // 버튼을 클릭했을 때 실행할 함수를 등록
  greetButton.addEventListener("click", function () {
    // 표시할 인사 메시지
    const greetingText = "안녕하세요! Cursor AI가 만든 첫 프로젝트입니다.";

    // 메시지 영역에 텍스트 넣기
    messageElement.textContent = greetingText;

    // hidden 클래스를 제거해서 메시지가 보이게 함
    messageElement.classList.remove("hidden");
  });
});
