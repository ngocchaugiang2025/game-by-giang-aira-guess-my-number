'use strict';
//chọn một phần tử
const player0El = document.querySelector('.player--0');
const player1El = document.querySelector('.player--1');

const score0El = document.querySelector('#score--0');
const score1El = document.getElementById('score--1'); //cách khác để lấy phần tử theo id (giống dòng trên⤴)
const current0El = document.getElementById('current--0');
const current1El = document.getElementById('current--1');

const diceEl = document.querySelector('.dice');
const btnNew = document.querySelector('.btn--new');
const btnRoll = document.querySelector('.btn--roll');
const btnHold = document.querySelector('.btn--hold');

let scores, currentScore, activePlayer, playing;

//điều kiện bắt đầu
const init = function () {
  //lưu trữ điểm số của cả 2 người chơi trong một
  scores = [0, 0]; //*(1)
  currentScore = 0; //điểm số hiện tại (điểm tổng)
  activePlayer = 0; // *(2) player1 (ng chs hiện tại) là 0, player 2 (ng chs tiếp theo) là 1. từ 0 -> 1, 1 thành 0, rồi từ 0 -> 1 (chứ thế lặp lại, nên dù 0 hay 1 thì cũng là 0 :D)
  playing = true;

  score0El.textContent = 0;
  score1El.textContent = 0;
  current0El.textContent = 0;
  current1El.textContent = 0;
  diceEl.classList.add('hidden'); //add class hidden bên style.css vào cho diceEl (tức là add class để ẩn hình xúc xắc ) - add classList thì không cần thêm dấu .
  player0El.classList.remove('player--winner');
  player1El.classList.remove('player--winner');
  player0El.classList.add('player--active'); //vì nó vốn ko phải là ng chơi đầu tiên nên ko cần remove
  player1El.classList.remove('player--active');
};

init();

const switchPlayer = function () {
  //Chuyển sang người chơi khác
  document.getElementById(`current--${activePlayer}`).textContent = 0; //tức là đặt CURRENT trở về 0 trước khi chuyển sang ng chơi tiếp theo
  currentScore = 0;
  activePlayer = activePlayer === 0 ? 1 : 0; //nếu activePlayer là 0, chuyển sang 1. Nếu không phải là 0 (tức là 1) thì chuyển thành 0
  //đổi màu nền sang người đang chơi
  player0El.classList.toggle('player--active');
  player1El.classList.toggle('player--active');
};

//---TUNG XÚC XẮC---
btnRoll.addEventListener('click', function () {
  if (playing) {
    //1. random xúc xắc ngẫu
    const dice = Math.trunc(Math.random() * 6) + 1; //dice là điểm thêm vào sau mỗi lần tung

    //2. Hiểu thị xúc xắc
    diceEl.classList.remove('hidden');
    diceEl.src = `dice-${dice}.png`;
    //Kiểm tra mặt xúc xắc bằng 1: nếu true, chuyển sang người chơi tiếp
    if (dice !== 1) {
      //thêm điểm tung vào điểm số hiện tại
      currentScore += dice; // giống như currentScore = currentScore + dice
      //phần tử động
      document.getElementById(`current--${activePlayer}`).textContent =
        currentScore; //nó giống cách dưới nhưng cách đó bị lặp và không linh hoạt ↙
      //document.getElementById("current--0").textContent = 0;
      //document.getElementById("current--1").textContent = 0;
    } else {
      switchPlayer();
    }
  }
});

//---THIẾT LẬP NÚT HOLD---
btnHold.addEventListener('click', function () {
  if (playing) {
    //1. Cộng điểm hiện tại vào điểm của ng chơi đang hoạt động
    scores[activePlayer] += currentScore; //nếu là player0 -> score[0], hoặc player1 -> [1], thì nó lấy giá trị đó cộng vs currentScore và gán cho điểm của ng chs hiện tại
    // score[1] = score[1] + currentScore
    document.getElementById(`score--${activePlayer}`).textContent =
      scores[activePlayer];
    //2. Kiểm tra số điểm ít nhất là 100 (>=100)
    if (scores[activePlayer] >= 100) {
      //Nếu đúng -> Kết thúc trò chơi
      playing = false;
      diceEl.classList.add('hidden');
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.add('player--winner');
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.remove('player--active'); //bắt buộc phải remove, vì vừa nãy đã toggle cho active-player, vì vậy cần loại bỏ điều này. Vì nếu ko, chương trình sẽ chuyển người chơi còn lại với tư cách là người chiến thắng.
    } else {
      //4. Nếu không -> chuyển sang người chơi tiếp theo
      switchPlayer();
    }
  }
});

//tức là nếu playing còn đang là true (game còn on) thì các code kia mới được thực thi
//ngược lại nếu playing là false (game kết thúc) thì các code kia sẽ ngừng hoạt động (cụ thể là các nút)

//---THIẾT LẬP NÚT NEW GAME---
btnNew.addEventListener('click', init);
