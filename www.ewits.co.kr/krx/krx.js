/* *******************************************************
 * filename : common.js
 * description : 전체적으로 사용되는 JS
 * date : 2018-03-02
******************************************************** */


jQuery(function($){
	/* *********************** 스크롤 터치시 커버 사라지게 ************************ */
	/* $(".stockTbl-wrapper").on("touchmove click",function  () {
		$(this).find(".stockTbl-scrollbar-cover").fadeOut(200);
	}); */
	/* *********************** 드래그 아이콘 추가 (2022-02-10) ************************ */
	$(".stocktbl-tit-box").append('<div class="stock-scroll-drag-guide"><div class="stock-scroll-drag-inner"><span class="drag-tail"><em class="tail"></em><i class="xi-touch hand-icon"></i></span></div></div>');
});

