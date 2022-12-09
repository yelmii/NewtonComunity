//차순 화살표 아이콘 회전
function iconRotate($this) {
  var icon = $($this).children();

  $(icon).toggleClass("rotate");
}

//출석체크 버튼 on
function toggleOn(ele) {
  $(ele).toggleClass("on");
  $(ele).siblings().removeClass("on");
  if ($(ele).hasClass()) {
  }
}

//캘린더, 월선택 테이블 on
function addOn(ele, wrapId) {
  $("#" + wrapId)
    .find("td")
    .removeClass("on");
  $(ele).addClass("on");
}

$("#calendar")
  .find("td")
  .click(function () {
    addOn($(this), "calendar");
  });

$("#monthTable")
  .find("td")
  .click(function () {
    addOn($(this), "monthTable");
  });

var CDate = new Date();
var today = new Date();
var selectCk = 0;

function checked(checkboxName) {
  if ($(`input[name="${checkboxName}"]`).is(":checked")) {
    $(`input[name="${checkboxName}"]`).parent().addClass("checked");
  } else {
    $(`input[name="${checkboxName}"]`).parent().removeClass("checked");
  }
}

function FnRadiochecked(checkboxName, value) {
  $(`input[name="${checkboxName}"]`).parent().removeClass("checked");

  if ($(`input[name="${checkboxName}"]:checked`).val() == value) {
    $(`input[name="${checkboxName}"]:checked`).parent().addClass("checked");
  }
}

function FnToggleOn(btn, boxId, isBox) {
  $(btn).toggleClass("on");
  if (isBox) {
    FnToggleHidden(boxId);
  }
}

function FnToggleHidden(boxId) {
  $("#" + boxId).toggleClass("hidden");
}

//hide / show
function FnModalShow(modalId) {
  $("#" + modalId).removeClass("hidden");
}
function FnModalHide(modalId) {
  $("#" + modalId).addClass("hidden");
}

var itemCount;
var html;
var html2;
//투표항목 추가
function FnVoteItemAdd(addBtn, addOptionWrap) {
  itemCount = $("#voteItemWrap").children().length;
  console.log(itemCount);
  html = `<li id="voteItem_${itemCount}" class="item-wrap">
  <div class="btn-del-wrap">
    <a href="#none" class="delete-item hide-font" onclick="FnVoteItemRemove(this, 'multipleCount')">삭제</a>
  </div>
  <div class="item">
    <input type="text" placeholder="항목을 입력하세요." id="voteItemInput_${itemCount}">
    <input id="upImg" type="file" hidden>
    <label for="upImg" class="btn-up-img"></label>
  </div>
</li>`;

  $(addBtn).before(html);

  html2 = `<option id="multiple_${itemCount}">${itemCount}개</option>`;
  $("#" + addOptionWrap).append(html2);
}

//투표항목 삭제
function FnVoteItemRemove(removeBtn, removeOptionWrap) {
  $(removeBtn).parent().parent().remove();
  $("#" + removeOptionWrap)
    .children()
    .last()
    .remove();
}

//공란시 경고문구
function FnVoteWarningMsg(startId) {
  var count = $(`[id^='${startId}']`).length;
  var blankCount = 0;
  for (var i = 0; i <= count; i++) {
    if ($(`[id^='${startId}']`).eq(i).val() == "") {
      blankCount++;
    }
  }
  if (blankCount == 0) {
    alert("pass");
  } else {
    alert("모든 항목을 입력해주세요.");
  }
}

function toggleClass(ele, className){
  $(ele).toggleClass(className);
}
$('#voteControlArea').click(function(){
  toggleClass('#voteControlArea', 'focus')
})