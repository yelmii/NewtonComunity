//차순 화살표 아이콘 회전
function iconRotate($this){
  var icon =  $($this).children();

  $(icon).toggleClass('rotate')
}

//출석체크 버튼 on
function toggleOn(ele){
  $(ele).toggleClass('on')
  $(ele).siblings().removeClass('on')
  if($(ele).hasClass()){
    
  }
}

//캘린더, 월선택 테이블 on
function addOn(ele, wrapId){
  $('#' + wrapId).find('td').removeClass('on')
  $(ele).addClass('on')
}

$('#calendar').find('td').click(function(){
  addOn($(this), 'calendar')
})

$('#monthTable').find('td').click(function(){
  addOn($(this), 'monthTable')
})

