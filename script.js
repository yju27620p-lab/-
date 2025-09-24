function submitTest() {
    let scoreEgen = 0;
    let scoreTeto = 0;

    // 성별 체크
    const genderSelected = document.querySelector('input[name="gender"]:checked');
    if (!genderSelected) {
        alert("성별을 선택해주세요.");
        return;
    }
    const gender = genderSelected.value;

    // 10문항 점수 계산
    for (let i = 1; i <= 10; i++) {
        const answer = document.querySelector(`input[name="q${i}"]:checked`);
        if (!answer) {
            alert(`문항 ${i}에 답변을 선택해주세요.`);
            return;
        }

        if (answer.value === "egen") scoreEgen++;
        else if (answer.value === "teto") scoreTeto++;
    }

    // 결과 산출
    let result = "";
    if (scoreEgen > scoreTeto && gender === "여") result = "에겐녀";
    else if (scoreEgen > scoreTeto && gender === "남") result = "에겐남";
    else if (scoreTeto > scoreEgen && gender === "여") result = "테토녀";
    else result = "테토남";

    document.getElementById("result").innerText = `당신의 성향: ${result}`;
}
